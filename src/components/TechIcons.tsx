import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (p: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "currentColor",
  width: 24,
  height: 24,
  "aria-hidden": true as const,
  ...p,
});

/* Geometric logos — reconstructed from primitives so they stay crisp at any size */

export const ReactIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor">
    <circle cx="12" cy="12" r="2.05" fill="currentColor" stroke="none" />
    <g strokeWidth="1.1">
      <ellipse cx="12" cy="12" rx="10" ry="3.9" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
    </g>
  </svg>
);

export const TailwindIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.48 12 7 12z" />
  </svg>
);

export const NextIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.3">
    <circle cx="12" cy="12" r="10.2" />
    <path d="M8.6 16.2V7.9l8.1 10.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.6 7.8v6.6" strokeLinecap="round" />
  </svg>
);

export const NodeIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.3">
    <path
      d="M12 2.2 21 7.2v9.6l-9 5-9-5V7.2l9-5Z"
      strokeLinejoin="round"
    />
    <path
      d="M14.4 9.1v4.6c0 .9-.8 1.5-2.1 1.5s-2.2-.6-2.2-1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const GitIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="4.6" r="2.1" />
    <circle cx="12" cy="19.4" r="2.1" />
    <circle cx="19" cy="10.4" r="2.1" />
    <path d="M12 6.7v10.6M12 12.6c3.4 0 5.4-.4 6.1-1.5" strokeLinecap="round" />
  </svg>
);

export const FigmaIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M9 2.6h3v6.8H9a3.4 3.4 0 0 1 0-6.8Z" />
    <path d="M12 2.6h3a3.4 3.4 0 0 1 0 6.8h-3V2.6Z" />
    <path d="M9 9.4h3v6.8H9a3.4 3.4 0 0 1 0-6.8Z" />
    <path d="M9 16.2h3v2.1a3.4 3.4 0 1 1-3-3.4v1.3Z" />
    <circle cx="15" cy="12.8" r="3.4" />
  </svg>
);

export const DatabaseIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.35">
    <ellipse cx="12" cy="5.4" rx="7.6" ry="3.1" />
    <path d="M4.4 5.4v13.2c0 1.7 3.4 3.1 7.6 3.1s7.6-1.4 7.6-3.1V5.4" strokeLinecap="round" />
    <path d="M4.4 12c0 1.7 3.4 3.1 7.6 3.1s7.6-1.4 7.6-3.1" strokeLinecap="round" />
  </svg>
);

export const MobileIcon = (p: IconProps) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.35">
    <rect x="6.2" y="2.2" width="11.6" height="19.6" rx="2.6" />
    <path d="M10.4 5.1h3.2" strokeLinecap="round" />
    <circle cx="12" cy="18.2" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const SparkIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 1.8 14.1 8a4.3 4.3 0 0 0 2.7 2.7l6.2 2.1-6.2 2.1a4.3 4.3 0 0 0-2.7 2.7L12 23.8l-2.1-6.2a4.3 4.3 0 0 0-2.7-2.7L1 12.8l6.2-2.1A4.3 4.3 0 0 0 9.9 8L12 1.8Z" />
  </svg>
);

/* Lettermark logos — these brands genuinely are wordmarks */

function Lettermark({
  label,
  rounded = 5,
  fs = 9.5,
  ...p
}: Omit<IconProps, "fontSize"> & {
  label: string;
  rounded?: number;
  fs?: number;
}) {
  return (
    <svg {...base(p)} fill="none">
      <rect
        x="1.6"
        y="1.6"
        width="20.8"
        height="20.8"
        rx={rounded}
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <text
        x="12"
        y="12"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fs}
        fontWeight="700"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="-0.5"
        fill="currentColor"
      >
        {label}
      </text>
    </svg>
  );
}

export const TypeScriptIcon = (p: IconProps) => <Lettermark label="TS" {...p} />;
export const JavaScriptIcon = (p: IconProps) => <Lettermark label="JS" {...p} />;
export const PostgresIcon = (p: IconProps) => <Lettermark label="PG" {...p} />;
export const DjangoIcon = (p: IconProps) => <Lettermark label="dj" {...p} />;
export const MongoIcon = (p: IconProps) => (
  <Lettermark label="db" fs={9} {...p} />
);
export const GeminiIcon = SparkIcon;

export type TechKey =
  | "react"
  | "next"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "node"
  | "django"
  | "postgres"
  | "mongodb"
  | "reactnative"
  | "gemini"
  | "git"
  | "figma";

export const TECH: Record<
  TechKey,
  { label: string; color: string; Icon: (p: IconProps) => React.ReactElement }
> = {
  react: { label: "React", color: "#61DAFB", Icon: ReactIcon },
  next: { label: "Next.js", color: "#FFFFFF", Icon: NextIcon },
  typescript: { label: "TypeScript", color: "#3178C6", Icon: TypeScriptIcon },
  javascript: { label: "JavaScript", color: "#F7DF1E", Icon: JavaScriptIcon },
  tailwind: { label: "Tailwind", color: "#38BDF8", Icon: TailwindIcon },
  node: { label: "Node.js", color: "#5FA04E", Icon: NodeIcon },
  django: { label: "Django", color: "#44B78B", Icon: DjangoIcon },
  postgres: { label: "PostgreSQL", color: "#4169E1", Icon: PostgresIcon },
  mongodb: { label: "MongoDB", color: "#47A248", Icon: MongoIcon },
  reactnative: { label: "React Native", color: "#61DAFB", Icon: MobileIcon },
  gemini: { label: "Gemini API", color: "#8E7CFF", Icon: GeminiIcon },
  git: { label: "Git", color: "#F05032", Icon: GitIcon },
  figma: { label: "Figma", color: "#F24E1E", Icon: FigmaIcon },
};

export const TECH_ORDER: TechKey[] = [
  "react",
  "next",
  "typescript",
  "tailwind",
  "reactnative",
  "node",
  "django",
  "postgres",
  "mongodb",
  "gemini",
  "javascript",
  "git",
  "figma",
];
