import type { ReactNode } from "react";

/**
 * Monoline schematic artwork for the Selected work cards — one drawing per
 * project, keyed by the `art` field in content.ts. Everything is inline SVG on
 * a 400x250 (16:10) canvas so the cards stay crisp at any width and ship no
 * image bytes.
 */
export type ProjectArtKey =
  | "biometric"
  | "asset-registry"
  | "dashboard"
  | "containers"
  | "cloud"
  | "pipeline";

const ACCENT = "#f5d000";

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg className="project-art" viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="250" fill="#121212" />
      <rect width="400" height="250" fill={`url(#${id}-grid)`} />
      {/* Corner registration marks — a recurring motif across all six. */}
      <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" fill="none">
        <path d="M20 34V20h14M366 20h14v14M380 216v14h-14M34 230H20v-14" />
      </g>
      <g fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

/** Fingerprint ridges under a scan line, with a clock for the "Time" half. */
function BiometricArt() {
  return (
    <Frame id="art-biometric">
      <path d="M178 148a22 25 0 0 1 44 0" />
      <path d="M162 148a38 44 0 0 1 76 0" />
      <path d="M146 148a54 62 0 0 1 108 0" />
      <path d="M130 148a70 80 0 0 1 140 0" />
      <path d="M114 148a86 99 0 0 1 172 0" opacity="0.55" />
      <path d="M178 148v26M200 152v30M222 148v26M162 148v18M238 148v18" opacity="0.7" />
      <line x1="104" y1="118" x2="296" y2="118" stroke={ACCENT} />
      <path d="M104 110v16M296 110v16" stroke={ACCENT} />
      <circle cx="330" cy="62" r="20" opacity="0.75" />
      <path d="M330 50v12l9 6" opacity="0.75" />
    </Frame>
  );
}

/** A record store feeding a grid of tracked assets. */
function AssetRegistryArt() {
  return (
    <Frame id="art-asset">
      <ellipse cx="112" cy="88" rx="38" ry="12" />
      <path d="M74 88v74a38 12 0 0 0 76 0V88" />
      <path d="M74 113a38 12 0 0 0 76 0M74 138a38 12 0 0 0 76 0" opacity="0.6" />
      <path d="M150 125h34M184 105v66" opacity="0.6" />
      <path d="M184 105h22M184 171h22" opacity="0.6" />
      <path d="M258 105h20M258 171h20" opacity="0.45" />
      <rect x="206" y="88" width="52" height="34" rx="4" />
      <rect x="278" y="88" width="52" height="34" rx="4" />
      <rect x="206" y="154" width="52" height="34" rx="4" />
      <rect x="278" y="154" width="52" height="34" rx="4" stroke={ACCENT} />
      <path d="M216 105h20M288 105h20M216 171h20" opacity="0.7" />
      <path d="M288 171h20" stroke={ACCENT} />
    </Frame>
  );
}

/** A live reporting panel: bars, a trend line and a KPI readout. */
function DashboardArt() {
  return (
    <Frame id="art-dashboard">
      <rect x="52" y="52" width="296" height="146" rx="8" />
      <path d="M52 78h296" opacity="0.6" />
      <circle cx="68" cy="65" r="3" opacity="0.6" />
      <circle cx="80" cy="65" r="3" opacity="0.6" />
      <circle cx="92" cy="65" r="3" opacity="0.6" />
      <path d="M76 176v-30M100 176v-52M124 176v-38M148 176v-66" />
      <path d="M172 176v-84" stroke={ACCENT} />
      <path d="M68 176h120" opacity="0.6" />
      <path d="M216 158l24-26 22 16 24-38 26 12 24-32" stroke={ACCENT} />
      <circle cx="336" cy="90" r="4" fill={ACCENT} stroke="none" />
      <path d="M216 176h120" opacity="0.6" />
      <path d="M216 98h18M216 110h34" opacity="0.55" />
    </Frame>
  );
}

/** Containerised services behind a security shield. */
function ContainersArt() {
  return (
    <Frame id="art-containers">
      <rect x="52" y="76" width="58" height="48" rx="4" />
      <rect x="122" y="76" width="58" height="48" rx="4" />
      <rect x="52" y="136" width="58" height="48" rx="4" />
      <rect x="122" y="136" width="58" height="48" rx="4" stroke={ACCENT} />
      <path d="M62 90h38M132 90h38M62 150h38" opacity="0.65" />
      <path d="M132 150h38" stroke={ACCENT} />
      <path d="M180 100h30M180 160h30" opacity="0.5" />
      <path d="M300 62l44 18v40c0 32-20 54-44 66-24-12-44-34-44-66V80z" stroke={ACCENT} />
      <path d="M282 128l14 14 26-28" stroke={ACCENT} />
    </Frame>
  );
}

/** Cloud platform fanning out into microservice nodes. */
function CloudArt() {
  return (
    <Frame id="art-cloud">
      <path d="M132 112a26 26 0 0 1 36-42 36 36 0 0 1 68 4 24 24 0 0 1 32 38z" />
      <path d="M132 112h136" />
      <path d="M156 112v34M204 112v34M252 112v34" opacity="0.6" />
      <path d="M145 165h22l11 19-11 19h-22l-11-19z" />
      <path d="M193 165h22l11 19-11 19h-22l-11-19z" stroke={ACCENT} />
      <path d="M241 165h22l11 19-11 19h-22l-11-19z" />
      <path d="M178 184h15M226 184h15" opacity="0.5" />
      <circle cx="204" cy="184" r="4" fill={ACCENT} stroke="none" />
    </Frame>
  );
}

/** Build → test → deploy → monitor, with a Lambda stage. */
function PipelineArt() {
  return (
    <Frame id="art-pipeline">
      <rect x="34" y="84" width="62" height="58" rx="6" />
      <rect x="128" y="84" width="62" height="58" rx="6" />
      <rect x="222" y="84" width="62" height="58" rx="6" stroke={ACCENT} />
      <rect x="316" y="84" width="52" height="58" rx="6" />
      <path d="M96 113h24M190 113h24M284 113h24" opacity="0.6" />
      <path d="M114 107l7 6-7 6M208 107l7 6-7 6M302 107l7 6-7 6" opacity="0.85" />
      <path d="M50 104h30M50 116h20M144 104h30M144 116h20" opacity="0.5" />
      <path d="M244 97l22 38M255 116l-14 19" stroke={ACCENT} />
      <path d="M328 116l8-10 8 10 8-12" opacity="0.75" />
      <path d="M34 176h334" opacity="0.35" />
      <path d="M34 176l30-14 28 22 30-26 28 18 30-22 28 26 30-18 28 14 30-20 28 20" opacity="0.5" />
    </Frame>
  );
}

const ART: Record<ProjectArtKey, () => ReactNode> = {
  biometric: BiometricArt,
  "asset-registry": AssetRegistryArt,
  dashboard: DashboardArt,
  containers: ContainersArt,
  cloud: CloudArt,
  pipeline: PipelineArt,
};

export function ProjectArt({ art }: { art: ProjectArtKey }) {
  const Art = ART[art];
  return <Art />;
}
