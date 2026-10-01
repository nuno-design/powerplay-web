/** Soft graphite friction; the animation controls its volume, not a recorded rhythm. */
export function pencilStrokeSamples(sampleRate: number) {
  const samples = new Float32Array(Math.ceil(sampleRate * .6));
  let seed = 1927;
  let low = 0;
  let body = 0;
  let pressure = 0;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296 * 2 - 1;
  };
  const lowRate = 1 - Math.exp(-2 * Math.PI * 600 / sampleRate);
  const bodyRate = 1 - Math.exp(-2 * Math.PI * 3200 / sampleRate);
  const pressureRate = 1 - Math.exp(-2 * Math.PI * 32 / sampleRate);
  for (let i = 0; i < samples.length; i++) {
    const noise = random();
    low += lowRate * (noise - low);
    body += bodyRate * (noise - body);
    pressure += pressureRate * (random() - pressure);
    const grain = .7 + Math.min(.6, Math.abs(pressure) * 5);
    // Feather the loop seam; substantially quieter than the original .065 track.
    const edge = Math.min(1, i / (sampleRate * .008), (samples.length - 1 - i) / (sampleRate * .008));
    samples[i] = (body - low) * grain * .012 * edge;
  }
  return samples;
}

/** Derive pressure from visible ink movement on each GSAP frame. No separate audio clock. */
export function createPencilSound(onState: (playing: boolean) => void) {
  let context: AudioContext | undefined;
  let source: AudioBufferSourceNode | undefined;
  let gain: GainNode | undefined;
  let muted = false;
  let disposed = false;
  let previousInk: number | undefined;
  let previousTime: number | undefined;
  const silence = () => {
    if (!context || !gain) return;
    gain.gain.cancelScheduledValues(context.currentTime);
    gain.gain.setTargetAtTime(0, context.currentTime, .006);
  };
  const sync = (visibleInk: number, animationTime: number) => {
    const dt = previousTime === undefined ? 0 : animationTime - previousTime;
    const delta = previousInk === undefined ? 0 : Math.max(0, visibleInk - previousInk);
    previousInk = visibleInk;
    previousTime = animationTime;
    if (disposed || muted || document.hidden || !context || context.state !== 'running' || !gain) return;
    // A paused, skipped, or completed frame cannot play queued strokes later.
    const pressure = dt > 0 && dt < .1 ? Math.min(1, delta / dt) : 0;
    const now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(pressure * .35, now, .006);
    // Release immediately if animation frames stop arriving (hidden tab or a stall).
    gain.gain.setTargetAtTime(0, now + .045, .006);
  };
  const enable = async () => {
    if (disposed) return;
    muted = false;
    try {
      context ??= new AudioContext({ latencyHint: 'interactive' });
      if (!source) {
        const samples = pencilStrokeSamples(context.sampleRate);
        const buffer = context.createBuffer(1, samples.length, context.sampleRate);
        buffer.copyToChannel(samples, 0);
        gain = context.createGain();
        gain.gain.value = 0;
        gain.connect(context.destination);
        source = context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(gain);
        source.start();
      }
      if (context.state !== 'running') await context.resume();
      if (disposed || muted) return;
      onState(context.state === 'running');
      // Stay silent until the next frame actually draws something.
    } catch { if (!disposed) onState(false); }
  };
  const hide = () => { if (document.hidden) silence(); };
  document.addEventListener('visibilitychange', hide);
  return {
    enable,
    sync,
    mute() { muted = true; silence(); onState(false); },
    dispose() {
      disposed = true;
      source?.stop();
      source?.disconnect();
      gain?.disconnect();
      source = undefined;
      document.removeEventListener('visibilitychange', hide);
      void context?.close().catch(() => {});
    },
  };
}
