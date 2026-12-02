import React, { useEffect, useRef } from 'react';
import type { FeaturedProject, ProjectStatus } from '../types';
import { useScrollLock } from '../hooks/useScrollLock';
import { getResponsiveImageProps } from '../utils/imageUtils';

interface ProjectModalProps {
  project: FeaturedProject | null;
  isOpen: boolean;
  onClose: () => void;
}

// --- Helper: Status Styles ---
const getStatusDotClass = (status: ProjectStatus) => {
  switch (status) {
    case 'active':
      return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]';
    case 'draft':
      return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]';
    case 'prototype':
      return 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]';
    case 'completed':
      return 'bg-zinc-500 shadow-[0_0_8px_rgba(113,113,122,0.4)]';
    default:
      return 'bg-gray-500';
  }
};

const getStatusTextClass = (status: ProjectStatus) => {
  switch (status) {
    case 'active':
      return 'text-emerald-400';
    case 'draft':
      return 'text-amber-400';
    case 'prototype':
      return 'text-rose-400';
    case 'completed':
      return 'text-zinc-400';
    default:
      return 'text-gray-400';
  }
};

// --- Helper: Tech Icons ---
type TechIconData = { short: string; color: string };

const TECH_ICON_MAP: Record<string, TechIconData> = {
  HTML: { short: 'HTML', color: '#f97316' },
  CSS: { short: 'CSS', color: '#38bdf8' },
  JavaScript: { short: 'JS', color: '#facc15' },
  'Web Audio Engine': { short: 'AUD', color: '#ec4899' },
  'Prompt-Driven Flow': { short: 'PDF', color: '#a855f7' },
  'Static Narrative Site': { short: 'SNS', color: '#22d3ee' },
  'Long-form Layout': { short: 'LFL', color: '#94a3b8' },
  'Multimedia Scaffolding': { short: 'MMS', color: '#f59e0b' },
  'Interactive Guide': { short: 'IG', color: '#10b981' },
  'Live HTML Experiences': { short: 'LHE', color: '#06b6d4' },
  'Research Synthesis': { short: 'RS', color: '#8b5cf6' },
  'Narrative Research': { short: 'NR', color: '#dc2626' },
  'Cross-Cultural Analysis': { short: 'CCA', color: '#d4af37' },
  'Mythic Structure': { short: 'MS', color: '#2d2520' },
  'Data Analysis Tool': { short: 'DAT', color: '#8B5CF6' },
  pandas: { short: 'PD', color: '#150458' },
  Streamlit: { short: 'ST', color: '#ff4b4b' },
  'Plotly Visualization': { short: 'PV', color: '#3f4f75' },
  'Audio Feature Extraction': { short: 'AFE', color: '#ec4899' },
  'Offline-First PWA': { short: 'PWA', color: '#3b82f6' },
  IndexedDB: { short: 'IDB', color: '#1c1c21' },
  'Service Worker': { short: 'SW', color: '#0b0b0f' },
  'Local-Only Privacy': { short: 'LOP', color: '#09090b' },
  'Client-Side Dashboard': { short: 'CSD', color: '#d4956d' },
  React: { short: 'RE', color: '#22d3ee' },
  TypeScript: { short: 'TS', color: '#60a5fa' },
  Tailwind: { short: 'TW', color: '#38bdf8' },
  'Data Visualization': { short: 'DV', color: '#b06a3a' },
  'Framer Motion': { short: 'FM', color: '#8b5c3c' },
  JSON: { short: 'JSON', color: '#3d2a1f' },
  'Local Persistence': { short: 'LP', color: '#d4956d' },
  'Spaced Repetition Logic': { short: 'SRL', color: '#b06a3a' },
  'Instant Game PWA': { short: 'IGP', color: '#3b82f6' },
  Vite: { short: 'VT', color: '#a855f7' },
  'Zero-Latency UI': { short: 'ZLU', color: '#1f2937' },
  Installable: { short: 'INS', color: '#374151' },
  'Offline Capable': { short: 'OC', color: '#111827' },
  'Real-Time Sync App': { short: 'RTSA', color: '#aa6c4b' },
  Firebase: { short: 'FB', color: '#f59e0b' },
  'Firestore Realtime': { short: 'FSR', color: '#be185d' },
  '3D Elements (Three.js)': { short: '3D', color: '#831843' },
  'Community Tracker': { short: 'CT', color: '#ef4444' },
  'Live Leaderboard': { short: 'LL', color: '#b91c1c' },
  'PWA Installable': { short: 'PWA', color: '#7f1d1d' },
  'Chart.js Analytics': { short: 'CJA', color: '#d4956d' },
  'Local-First Utility': { short: 'LFU', color: '#84cc16' },
  'File System Access API': { short: 'FSAA', color: '#65a30d' },
  'Privacy-Centric': { short: 'PC', color: '#4b5320' },
  'Private Journaling PWA': { short: 'PJP', color: '#8b5cf6' },
  'Encrypted Local Storage': { short: 'ELS', color: '#6d28d9' },
  'Export to JSON/Zip': { short: 'EJZ', color: '#4c1d95' },
  'Interactive Visualization': { short: 'IV', color: '#06b6d4' },
  'WebGL (OGL)': { short: 'WGL', color: '#0891b2' },
  'Dynamic Modeling': { short: 'DM', color: '#164e63' },
  Python: { short: 'PY', color: '#3776ab' },
  Markdown: { short: 'MD', color: '#083fa1' },
  // ... (Add others as needed, default fallback exists)
};

const getTechData = (tech: string): TechIconData => {
  if (TECH_ICON_MAP[tech]) return TECH_ICON_MAP[tech];
  return {
    short: tech.substring(0, 2).toUpperCase(),
    color: '#94a3b8', // Slate-400 default
  };
};

// --- Component: System Specs (New Structured Design) ---
const SystemSpecs: React.FC<{
  techSpecs?: { model: string; stack: string[]; features: string[] };
}> = ({ techSpecs }) => {
  if (!techSpecs) return null;

  return (
    <div className="mt-auto pt-4 border-t border-white/5">
      <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 mb-3">
        System Architecture
      </div>

      {/* Model */}
      <div className="mb-4">
        <div className="text-[10px] font-medium text-zinc-400 mb-2 uppercase tracking-wide">
          Model
        </div>
        <div className="px-3 py-2 rounded-lg border border-white/20 bg-transparent hover:border-white/30 transition-colors">
          <span className="text-[13px] font-medium text-white/90">{techSpecs.model}</span>
        </div>
      </div>

      {/* Stack & Features - Two Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Stack - Vertical */}
        <div>
          <div className="text-[10px] font-medium text-zinc-400 mb-2 uppercase tracking-wide">
            Stack
          </div>
          <div className="space-y-2">
            {techSpecs.stack.map((tech) => {
              const data = getTechData(tech);
              return (
                <div
                  key={tech}
                  className="group flex items-center gap-2 px-3 py-2 rounded-full border-2 transition-all hover:scale-102 hover:-translate-y-0.5"
                  style={{
                    borderColor: `${data.color}60`,
                    backgroundColor: 'transparent',
                    boxShadow: `inset 0 0 12px ${data.color}15, 0 0 8px ${data.color}20`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: data.color, boxShadow: `0 0 4px ${data.color}` }}
                  />
                  <span className="text-[11px] font-medium text-zinc-300 group-hover:text-zinc-100 transition-colors">
                    {tech}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Features - Vertical */}
        <div>
          <div className="text-[10px] font-medium text-zinc-400 mb-2 uppercase tracking-wide">
            Features
          </div>
          <div className="space-y-2">
            {techSpecs.features.map((feature) => (
              <div
                key={feature}
                className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-transparent text-zinc-300 text-[11px] font-medium transition-all hover:-translate-y-0.5"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Component: Text Formatter ---
const FormattedDescription: React.FC<{ text: string }> = ({ text }) => {
  // Split by double newline to create paragraphs
  const paragraphs = text.split('\n\n').filter(Boolean);

  return (
    <div className="space-y-3 text-zinc-300 text-[14px] leading-[1.6] font-light">
      {paragraphs.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  );
};

const getLinkLabel = (project: FeaturedProject): string => {
  if (project.href?.startsWith('https://github.com/')) return 'View Repository';
  if (project.title === 'Hermes') return 'Read Newspaper';
  return project.type === 'app' ? 'Open App' : 'Open Project';
};

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

// --- Component: Landscape Modal ---
const LandscapeModal: React.FC<{ project: FeaturedProject; onClose: () => void }> = ({
  project,
  onClose,
}) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [iframeLoaded, setIframeLoaded] = React.useState(false);
  const [desktopScale, setDesktopScale] = React.useState(1);
  const panelRef = useRef<HTMLDivElement>(null);
  const linkLabel = getLinkLabel(project);

  useEffect(() => {
    const panel = panelRef.current;
    if (!project.demoUrl || !panel) return;

    const update = () => {
      setDesktopScale(
        Math.min(1, panel.clientWidth / DESKTOP_WIDTH, panel.clientHeight / DESKTOP_HEIGHT)
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [project.demoUrl]);

  // Modal images are above-the-fold, use eager loading
  const imageProps = getResponsiveImageProps(project.img, true);

  return (
    <>
      {/* Left: desktop preview or hero image */}
      <div
        ref={panelRef}
        className={`relative w-full h-[300px] md:h-full overflow-hidden bg-black group${project.demoUrl ? ' shrink-0' : ''}`}
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-800/50 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
        )}
        <img
          className={`w-full h-full object-cover transition-all duration-[2s] ease-out group-hover:scale-[1.02] ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          src={imageProps.src}
          srcSet={imageProps.srcSet}
          sizes={imageProps.sizes}
          alt={project.alt}
          loading={imageProps.loading}
          decoding={imageProps.decoding}
          onLoad={() => setImageLoaded(true)}
        />
        {project.demoUrl && (
          <>
            <div
              className={`absolute inset-0 flex items-center justify-center bg-black ${
                iframeLoaded ? 'visible' : 'invisible'
              }`}
            >
              <iframe
                src={project.demoUrl}
                title={`${project.title} live preview`}
                className="block shrink-0 border-none"
                width={DESKTOP_WIDTH}
                height={DESKTOP_HEIGHT}
                style={{ transform: `scale(${desktopScale})`, transformOrigin: 'center' }}
                loading="lazy"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-presentation"
                onLoad={() => setIframeLoaded(true)}
              />
            </div>
            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse flex-shrink-0"
                style={{
                  backgroundColor: project.theme.primary,
                  boxShadow: `0 0 6px ${project.theme.primary}cc`,
                }}
              />
              <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">
                Live Preview
              </span>
            </div>
          </>
        )}
      </div>

      {/* Right: Content */}
      <div className="w-full min-h-0 p-6 md:p-8 flex flex-col overflow-y-auto overflow-x-hidden">
        {/* Header Section */}
        <div className="mb-4">
          <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">
            {project.title}
          </h2>

          <div className="flex items-center flex-wrap gap-3">
            {/* Tag */}
            <span
              className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border bg-white/[0.02]"
              style={{ borderColor: `${project.theme.primary}40`, color: project.theme.primary }}
            >
              {project.tag}
            </span>

            {/* Status */}
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${getStatusDotClass(project.status)}`} />
              <span
                className={`text-[10px] font-bold tracking-wider uppercase ${getStatusTextClass(project.status)}`}
              >
                {project.status === 'completed' ? 'Completed' : project.status}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-5">
          <FormattedDescription text={project.fullDesc || project.desc} />
        </div>

        {/* System Specs (Pushed to bottom via mt-auto in component) */}
        <SystemSpecs techSpecs={project.techSpecs} />

        {/* Footer Actions */}
        {project.href ? (
          <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-emerald-400 transition-colors group"
            >
              {linkLabel}
              <span className="material-symbols-outlined text-lg group-hover:translate-x-0.5 transition-transform">
                arrow_outward
              </span>
            </a>
          </div>
        ) : (
          <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
            <button
              disabled
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 cursor-not-allowed"
            >
              Coming Soon
              <span className="material-symbols-outlined text-lg">schedule</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

// --- Component: Square Modal — Static Image variant (original) ---
const SquareImageModal: React.FC<{ project: FeaturedProject; onClose: () => void }> = ({ project, onClose }) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const linkLabel = getLinkLabel(project);

  const imageProps = getResponsiveImageProps(project.img, true);

  return (
    <>
      <div className="w-full md:w-[45%] bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center p-12 relative overflow-hidden">
        {/* Ambient background glow based on theme */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at center, ${project.theme.primary}20 0%, transparent 70%)`,
          }}
        />
        {!imageLoaded && (
          <div className="w-full h-auto max-w-[280px] aspect-square relative z-10 bg-zinc-800 rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
        )}
        <img
          className={`w-full h-auto max-w-[280px] relative z-10 drop-shadow-2xl transform transition-all duration-500 hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          src={imageProps.src}
          srcSet={imageProps.srcSet}
          sizes={imageProps.sizes}
          alt={project.alt}
          loading={imageProps.loading}
          decoding={imageProps.decoding}
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      <div className="flex-1 p-8 md:p-10 overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h2 className="font-display text-3xl font-bold text-white mb-3">{project.title}</h2>
          <div className="flex items-center gap-3">
            <span
              className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border bg-white/[0.02]"
              style={{ borderColor: `${project.theme.primary}40`, color: project.theme.primary }}
            >
              {project.tag}
            </span>
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${getStatusDotClass(project.status)}`} />
              <span className={`text-[10px] font-bold tracking-wider uppercase ${getStatusTextClass(project.status)}`}>
                {project.status === 'completed' ? 'Completed' : project.status}
              </span>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <FormattedDescription text={project.fullDesc || project.desc} />
        </div>
        <SystemSpecs techSpecs={project.techSpecs} />
        {project.href ? (
          <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
            <a
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold text-sm rounded-lg hover:bg-zinc-200 transition-colors"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{linkLabel}</span>
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </a>
          </div>
        ) : (
          <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
            <button disabled className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 text-white font-semibold text-sm rounded-lg cursor-not-allowed opacity-50">
              <span>Coming Soon</span>
              <span className="material-symbols-outlined text-base">schedule</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

const LaunchVideo = ({
  title,
  video,
}: {
  title: string;
  video: NonNullable<FeaturedProject['video']>;
}) => {
  const playerRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = React.useState(false);

  return (
    <figure className="mb-8 shrink-0">
      <div
        className={`relative mx-auto w-full overflow-hidden rounded-lg bg-black ${
          video.orientation === 'portrait' ? 'aspect-[9/16] max-w-[min(11.25rem,28dvh)]' : 'aspect-video'
        }`}
      >
        <video
          ref={playerRef}
          className="absolute inset-0 h-full w-full object-contain"
          poster={video.poster}
          preload="none"
          controls={started}
          playsInline
          tabIndex={started ? 0 : -1}
          aria-label={`${title} launch video`}
        />
        {!started && (
          <button
            type="button"
            className="absolute inset-0 grid place-items-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            aria-label={`Play ${title} launch video`}
            onClick={() => {
              const player = playerRef.current;
              if (!player) return;
              player.src = video.src;
              setStarted(true);
              player.focus();
              void player.play().catch(() => {
                // The native controls remain available if playback fails.
              });
            }}
          >
            <span className="rounded-full bg-black/80 px-4 py-2 text-sm font-semibold text-white">
              ▶ Play launch video
            </span>
          </button>
        )}
      </div>
      {video.credit && (
        <figcaption className="mt-2 text-center text-xs text-zinc-400">{video.credit}</figcaption>
      )}
    </figure>
  );
};

// --- Component: Square Modal — Live Embed variant ---
const SquareEmbedModal: React.FC<{ project: FeaturedProject; onClose: () => void }> = ({ project, onClose }) => {
  const [iframeLoaded, setIframeLoaded] = React.useState(false);
  const [phoneScale, setPhoneScale] = React.useState(1);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const linkLabel = getLinkLabel(project);

  // Compute scale so the 873px-tall bezel fits within the panel height
  React.useEffect(() => {
    const update = () => {
      const panelH = panelRef.current?.clientHeight ?? window.innerHeight;
      const padding = 64; // breathing room top/bottom
      const scale = Math.min(1, (panelH - padding) / 873);
      setPhoneScale(scale);
    };
    update();
    const ro = new ResizeObserver(update);
    if (panelRef.current) ro.observe(panelRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      {/* Left: live phone embed */}
      <div
        ref={panelRef}
        className="w-full md:w-[55%] self-stretch relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-zinc-900 to-black"
      >
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 0 80px rgba(0,0,0,0.6)' }} />

        {/* Phone bezel — scaled to fit viewport height */}
        <div
          className="relative z-10 flex-shrink-0"
          style={{
            width: '392px',
            height: '873px',
            transform: `scale(${phoneScale})`,
            transformOrigin: 'center center',
          }}
        >
          <div
            className="w-full h-full rounded-[36px] overflow-hidden"
            style={{
              boxShadow: `0 48px 96px rgba(0,0,0,0.8), 0 0 0 8px #1c1c1e, 0 0 0 9px #2a2a2a`,
              background: '#000',
            }}
          >
          {!iframeLoaded && (
            <div className="absolute inset-0 bg-zinc-900 overflow-hidden z-10">
              <div className="absolute inset-0 bg-gradient-to-b from-zinc-800/60 via-zinc-700/30 to-zinc-800/60 animate-pulse" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-40">
                <div className="w-8 h-8 rounded-full border-2 border-zinc-500 border-t-transparent animate-spin" />
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Loading</span>
              </div>
            </div>
          )}
          <iframe
            src={project.demoUrl}
            title={`${project.title} live demo`}
            className="w-full h-full border-none block"
            loading="lazy"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-presentation"
            onLoad={() => setIframeLoaded(true)}
          />
          </div>
        </div>

        {/* Live Demo badge */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse flex-shrink-0"
            style={{
              backgroundColor: project.theme.primary,
              boxShadow: `0 0 6px ${project.theme.primary}cc`,
            }}
          />
          <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">Live Demo</span>
          <span className="text-[9px] text-zinc-600">·</span>
          <span className="text-[9px] font-mono text-zinc-500">best on mobile</span>
        </div>
      </div>

      {/* Right: content card, centred vertically */}
      <div className="w-full md:w-[45%] self-stretch flex items-center py-6 px-4 md:px-6 overflow-hidden">
        <div className="w-full max-h-full overflow-y-auto flex flex-col p-6 md:p-8 rounded-2xl bg-[#121212] border border-white/10 shadow-2xl">
        <div className="mb-6">
          <h2 className="font-display text-3xl font-bold text-white mb-3">{project.title}</h2>
          <div className="flex items-center gap-3">
            <span
              className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border bg-white/[0.02]"
              style={{ borderColor: `${project.theme.primary}40`, color: project.theme.primary }}
            >
              {project.tag}
            </span>
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${getStatusDotClass(project.status)}`} />
              <span className={`text-[10px] font-bold tracking-wider uppercase ${getStatusTextClass(project.status)}`}>
                {project.status === 'completed' ? 'Completed' : project.status}
              </span>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <FormattedDescription text={project.fullDesc || project.desc} />
        </div>
        {project.video && <LaunchVideo key={project.video.src} title={project.title} video={project.video} />}
        <SystemSpecs techSpecs={project.techSpecs} />
        {project.href ? (
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
            <a
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold text-sm rounded-lg hover:bg-zinc-200 transition-colors self-end"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{linkLabel}</span>
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </a>
            {/* Desktop swipe hint */}
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                <defs>
                  <mask id="phone-cutout-right">
                    <rect width="24" height="24" fill="white"/>
                    <rect x="14.5" y="9" width="9" height="14" rx="2.5" fill="black" stroke="none"/>
                  </mask>
                </defs>
                <g mask="url(#phone-cutout-right)">
                  <rect x="2" y="3" width="20" height="13" rx="2"/>
                  <path d="M2 16h20"/>
                </g>
                <rect x="15" y="10.5" width="6" height="11" rx="1.5"/>
              </svg>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                On desktop, open the app then enable <span className="text-zinc-400 font-mono">DevTools → Device Toolbar</span> for full touch emulation.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
            <button disabled className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 text-white font-semibold text-sm rounded-lg cursor-not-allowed opacity-50">
              <span>Coming Soon</span>
              <span className="material-symbols-outlined text-base">schedule</span>
            </button>
          </div>
        )}
        </div>
      </div>
    </>
  );
};

// --- Component: Square Modal — router ---
const SquareModal: React.FC<{ project: FeaturedProject; onClose: () => void }> = ({ project, onClose }) => {
  if (project.demoUrl) return <SquareEmbedModal project={project} onClose={onClose} />;
  return <SquareImageModal project={project} onClose={onClose} />;
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  useScrollLock(isOpen);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      modalRef.current?.focus();
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!project) return null;

  const isLandscape = project.orientation === 'landscape';
  const hasEmbed = !isLandscape && !!project.demoUrl;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose} />

      <div
        ref={modalRef}
        id="modal-content"
        className={`
            relative w-full border border-white/10 shadow-2xl
            transform transition-all duration-500 ease-out
            ${isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-8 opacity-0'}
            ${
              isLandscape
                ? 'max-w-7xl h-full md:h-auto md:max-h-[85vh] flex flex-col md:grid md:grid-cols-[1.6fr_1fr] rounded-none md:rounded-2xl md:overflow-hidden bg-[#121212]'
                : hasEmbed
                  ? 'max-w-7xl h-full md:h-auto md:max-h-[min(90vh,_900px)] flex flex-col md:flex-row rounded-none md:rounded-2xl overflow-hidden bg-transparent'
                  : 'max-w-7xl h-full md:h-auto md:max-h-[85vh] flex flex-col md:flex-row rounded-none md:rounded-2xl overflow-hidden bg-[#121212]'
            }
        `}
      >
        <button
          className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-white/20 text-white/70 hover:text-white transition-all backdrop-blur-sm"
          onClick={onClose}
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {isLandscape ? (
          <LandscapeModal key={project.demoUrl} project={project} onClose={onClose} />
        ) : (
          <SquareModal project={project} onClose={onClose} />
        )}
      </div>
    </div>
  );
};
