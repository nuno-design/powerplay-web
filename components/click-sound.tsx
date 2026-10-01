'use client';

import { useEffect } from 'react';

/** Two dry switch transients: the mouse button pressing and releasing. */
function createMouseClick(context: AudioContext) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.075), context.sampleRate);
  const samples = buffer.getChannelData(0);
  let seed = 73;
  for (const [offset, strength, pitch] of [[0, 1, 1], [0.028, 0.65, 1.18]]) {
    let previousNoise = 0;
    const start = Math.floor(offset * context.sampleRate);
    for (let i = start; i < samples.length; i++) {
      const t = (i - start) / context.sampleRate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = (seed / 4294967296) * 2 - 1;
      // A sharp switch snap with a very short plastic-shell resonance.
      const snap = (noise - previousNoise * 0.65) * Math.exp(-t * 780);
      const shell = (
        Math.sin(2 * Math.PI * 2250 * pitch * t) * 0.28 +
        Math.sin(2 * Math.PI * 3950 * pitch * t) * 0.16 +
        Math.sin(2 * Math.PI * 1150 * pitch * t) * 0.07
      ) * Math.exp(-t * 480);
      const attack = Math.min(1, t / 0.00015);
      samples[i] += (snap * 0.55 + shell) * attack * strength * 0.18;
      previousNoise = noise;
    }
  }
  return buffer;
}

/** Mechanical mouse feedback anywhere on the page, including empty space. */
export function ClickSound() {
  useEffect(() => {
    let context: AudioContext | undefined;
    let clickBuffer: AudioBuffer | undefined;
    let disposed = false;
    let lastClick = 0;

    const play = async (event: MouseEvent) => {
      if (!event.isTrusted || event.button !== 0 || document.hidden || document.documentElement.hasAttribute('data-intro')) return;
      const now = performance.now();
      if (now - lastClick < 45) return;
      lastClick = now;

      try {
        // Create audio only after a real interaction, never on page load.
        context ??= new AudioContext();
        if (context.state !== 'running') await context.resume();
        if (disposed || context.state !== 'running') return;

        clickBuffer ??= createMouseClick(context);
        const source = context.createBufferSource();
        source.buffer = clickBuffer;
        // Raise the whole switch sound by about seven semitones for a crisp tick.
        source.playbackRate.value = 1.5;
        source.connect(context.destination);
        source.onended = () => source.disconnect();
        source.start();
      } catch {
        // Audio support or browser restrictions must never block an interaction.
      }
    };

    document.addEventListener('click', play, { capture: true, passive: true });
    return () => {
      disposed = true;
      document.removeEventListener('click', play, true);
      void context?.close().catch(() => {});
    };
  }, []);

  return null;
}
