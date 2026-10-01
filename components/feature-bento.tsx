const capabilities = [
  {
    title: 'Security & compliance',
    description: 'ISO-compliant security and end-to-end encryption to protect your project data.',
    image: 'security',
  },
  {
    title: 'Connected systems',
    description: 'Connect with Tally and SAP. Keep your business records working together.',
    image: 'integrations',
  },
  {
    title: 'Control at every step',
    description: 'Set roles, permissions, and approvals. Give every request a clear path.',
    image: 'control',
  },
  {
    title: 'Made for your process',
    description: 'Add custom fields to your documents and capture the details your projects need.',
    image: 'customisation',
  },
];

// Recolor the original drawing inside selected faces, preserving its exact hatching.
const accentFaces: Record<string, string> = {
  security: 'M775 708 L888 675 Q905 671 905 691 L905 779 Q904 796 888 801 L781 832 Q760 839 760 818 L760 730 Q759 714 775 708 Z M836 720 C815 724 812 749 826 760 L820 796 L852 787 L845 758 C862 743 857 716 836 720 Z',
  integrations: 'M557 193 L628 151 L697 192 L628 234 Z M209 650 C209 622 247 602 288 602 C333 602 370 623 371 650 C371 679 334 701 288 701 C246 701 209 679 209 650 Z M910 641 L969 604 L1025 640 L969 675 Z M859 698 L901 674 L942 697 L902 723 Z M989 698 L1043 667 L1082 693 L1030 724 Z',
  control: 'M115 915 Q112 919 116 927 L175 1025 Q179 1031 185 1027 L301 934 L276 891 L178 967 L137 905 Q132 900 127 904 Z M518 675 L542 657 L580 707 L673 625 L697 661 L581 770 L519 685 Z M998 305 C1036 307 1068 339 1069 384 C1071 422 1047 444 1017 441 C986 438 959 415 952 387 L876 447 Q870 453 877 465 L905 506 L921 493 L909 472 L922 462 L942 480 L956 466 L939 445 L974 419 C941 385 941 329 969 312 Q983 303 998 305 Z M1008 341 C990 343 993 371 1009 387 C1030 409 1046 390 1036 365 C1030 349 1019 340 1008 341 Z',
  customisation: 'M416 486 L516 451 L516 530 L416 562 Z M416 615 L516 584 L516 659 L416 696 Z M456 788 L856 659 L856 702 L456 832 Z M981 969 C1000 968 1008 990 1002 1019 C996 1048 979 1069 960 1065 C941 1062 930 1044 935 1022 C940 994 960 971 981 969 Z',
};

function EnterpriseAccent({ image }: { image: string }) {
  const faceId = `enterprise-face-${image}`;
  const inkId = `enterprise-secondary-ink-${image}`;
  return <svg className="enterprise-accent" viewBox="0 0 1254 1254" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id={faceId}>
        <path d={accentFaces[image]} clipRule="evenodd" />
      </clipPath>
      <filter id={inkId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feFlood floodColor="white" result="paper" />
        <feComposite in="SourceGraphic" in2="paper" operator="over" result="drawing" />
        <feBlend in="drawing" in2="drawing" mode="multiply" result="doubleInk" />
        <feComposite in="doubleInk" in2="drawing" operator="arithmetic" k2=".85" k3=".15" />
        <feComponentTransfer result="accentInk">
          <feFuncR type="gamma" amplitude="1" exponent="1.6" offset="0" />
        </feComponentTransfer>
        {/* Widen the dark hatch lines slightly before applying the secondary brand color. */}
        <feMorphology in="accentInk" operator="erode" radius="5" result="widerInk" />
        <feComposite in="widerInk" in2="accentInk" operator="arithmetic" k2=".5" k3=".5" />
        {/* Keep the hatch texture with a light red wash beneath the accent ink. */}
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1 0 0 0 1" result="inkMask" />
        <feComponentTransfer in="inkMask" result="shadedInkMask">
          <feFuncA type="linear" slope=".85" intercept=".15" />
        </feComponentTransfer>
        <feFlood floodColor="var(--brand-secondary)" result="brandInk" />
        <feComposite in="brandInk" in2="shadedInkMask" operator="in" result="coloredInk" />
      </filter>
    </defs>
    <g clipPath={`url(#${faceId})`}>
      <image href={`/images/enterprise-${image}-sketch.png`} width="1254" height="1254" filter={`url(#${inkId})`} />
    </g>
  </svg>;
}

export function FeatureBento() {
  return <section className="feature-bento" aria-labelledby="feature-bento-title">
    <svg className="enterprise-filter-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id="enterprise-brand-ink" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feFlood floodColor="white" result="paper" />
          <feComposite in="SourceGraphic" in2="paper" operator="over" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1 0 0 0 1" result="inkMask" />
          <feFlood floodColor="var(--illustration-ink, var(--blue))" result="brandInk" />
          <feComposite in="brandInk" in2="inkMask" operator="in" result="coloredInk" />
        </filter>
        {[{ id: 'enterprise-dark-ink', color: 'var(--enterprise-ink)', opacity: 1 }, { id: 'enterprise-hover-ink', color: 'var(--enterprise-hover-ink)', opacity: 1 }].map(({ id, color, opacity }) => <filter key={id} id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feFlood floodColor="white" result="paper" />
          <feComposite in="SourceGraphic" in2="paper" operator="over" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1 0 0 0 1" result="inkMask" />
          <feFlood floodColor={color} floodOpacity={opacity} result="brandInk" />
          <feComposite in="brandInk" in2="inkMask" operator="in" />
        </filter>)}
      </defs>
    </svg>
    <div className="section-heading">
      <h2 id="feature-bento-title">Enterprise-grade<br />by design.</h2>
      <p>Security, control, and customisation. The simplicity your teams want, with the confidence your business needs.</p>
    </div>
    <div className="feature-bento-row">
      {capabilities.map(({ title, description, image }) => <article className="feature-bento-card" key={image}>
        <div className={`enterprise-artwork enterprise-artwork-${image}`} aria-hidden="true">
          <img className="enterprise-illustration" src={`/images/enterprise-${image}-sketch.png`} alt="" width="1254" height="1254" loading="lazy" decoding="async" />
          <img className="enterprise-shading" src={`/images/enterprise-${image}-sketch.png`} alt="" width="1254" height="1254" loading="lazy" decoding="async" />
          <EnterpriseAccent image={image} />
        </div>
        <div className="feature-bento-copy"><h3>{title}</h3><p>{description}</p></div>
      </article>)}
    </div>
  </section>;
}
