import React, { useState } from 'react';
import {
  Download,
  Monitor,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Package,
  Store,
  Laptop,
  Terminal,
  AlertTriangle,
} from 'lucide-react';

type PlatformTab = 'windows' | 'macos' | 'linux';

const MS_STORE_DEEP_LINK = 'ms-windows-store://pdp/?productid=9NRKBTCCZWJ1';
const MS_STORE_WEB_URL = 'https://apps.microsoft.com/detail/9NRKBTCCZWJ1';

export const DownloadSection: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<PlatformTab>('windows');

  const windowsPackages = [
    {
      title: 'Windows Setup Installer',
      ext: '.exe',
      icon: Monitor,
      badge: 'Recommended',
      desc: 'Standard setup executable with auto-updater, desktop shortcut, and registry deep-link integration.',
      file: 'WriteIn_4.3.1_x64-setup.exe',
      size: '~12 MB',
      recommended: true,
      href: 'https://github.com/carlodandan/writein/releases/download/v4.3.1/WriteIn_4.3.1_x64-setup.exe',
    },
    {
      title: 'Windows MSI Package',
      ext: '.msi',
      icon: Package,
      badge: 'Standard Installer',
      desc: 'Native Microsoft Windows Installer package with passive installation support for clean setups.',
      file: 'WriteIn_4.3.1_x64_en-US.msi',
      size: '~14 MB',
      recommended: false,
      href: 'https://github.com/carlodandan/writein/releases/download/v4.3.1/WriteIn_4.3.1_x64_en-US.msi',
    },
  ];

  const macosPackages = [
    {
      title: 'macOS Apple Silicon',
      ext: '.dmg',
      icon: Laptop,
      badge: 'Recommended • Alpha/Beta',
      desc: 'Native build for Apple Silicon Macs (M1, M2, M3, M4).',
      file: 'WriteIn_4.3.1_aarch64.dmg',
      arch: 'Apple Silicon (aarch64)',
      recommended: true,
      href: 'https://github.com/carlodandan/writein/releases/download/v4.3.1/WriteIn_4.3.1_aarch64.dmg',
    },
    {
      title: 'macOS Intel',
      ext: '.dmg',
      icon: Laptop,
      badge: 'Intel x64 • Alpha/Beta',
      desc: 'Native build for Intel-based Macs.',
      file: 'WriteIn_4.3.1_x64.dmg',
      arch: 'Intel (x86_64)',
      recommended: false,
      href: 'https://github.com/carlodandan/writein/releases/download/v4.3.1/WriteIn_4.3.1_x64.dmg',
    },
  ];

  const linuxPackages = [
    {
      title: 'Debian / Ubuntu Package',
      ext: '.deb',
      icon: Package,
      badge: '.deb • Alpha/Beta',
      desc: 'Standard .deb package for Ubuntu 22.04+, Debian, Linux Mint, and Pop!_OS.',
      file: 'WriteIn_4.3.1_amd64.deb',
      arch: 'x86_64 / amd64',
      recommended: true,
      href: 'https://github.com/carlodandan/writein/releases/download/v4.3.1/WriteIn_4.3.1_amd64.deb',
    },
    {
      title: 'Standalone AppImage',
      ext: '.AppImage',
      icon: Terminal,
      badge: 'Portable • Alpha/Beta',
      desc: 'Portable standalone executable for all major Linux distributions.',
      file: 'WriteIn_4.3.1_amd64.AppImage',
      arch: 'x86_64 / amd64',
      recommended: false,
      href: 'https://github.com/carlodandan/writein/releases/download/v4.3.1/WriteIn_4.3.1_amd64.AppImage',
    },
  ];

  const tabs: { id: PlatformTab; label: string; icon: React.ElementType; tag?: string }[] = [
    { id: 'windows', label: 'Windows', icon: Monitor },
    { id: 'macos', label: 'macOS', icon: Laptop, tag: 'Alpha/Beta' },
    { id: 'linux', label: 'Linux', icon: Terminal, tag: 'Alpha/Beta' },
  ];

  return (
    <section id="download" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[var(--paper-desk)] border border-[var(--paper-border)] text-xs font-semibold text-[var(--amber-accent)] shadow-2xs">
            <Monitor className="w-3.5 h-3.5" />
            <span>Windows • macOS • Linux</span>
          </div>
          <h2 className="font-serif-novel text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink-primary)]">
            Download WriteIn
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            100% free, private, and local-first with zero accounts or subscriptions. Officially tested on Windows 10/11, with community Alpha/Beta builds for macOS and Linux.
          </p>
        </div>

        {/* Platform Switcher Tabs */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Download platform"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[var(--paper-desk)] border border-[var(--paper-border)] shadow-2xs"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activePlatform === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePlatform(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] shadow-xs border border-[var(--paper-border)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--amber-accent)]' : ''}`} />
                  <span>{tab.label}</span>
                  {tab.tag && (
                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                      {tab.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Windows Downloads */}
        {activePlatform === 'windows' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Microsoft Store Card */}
            <div className="p-6 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] shadow-xs hover:border-[var(--amber-accent)]/50 flex flex-col justify-between space-y-6 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[var(--paper-desk)] border border-[var(--paper-border-subtle)] flex items-center justify-center text-[var(--amber-accent)]">
                    <Store className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                    Microsoft Store
                  </span>
                </div>

                <div>
                  <h3 className="font-serif-novel text-xl font-bold text-[var(--ink-primary)]">
                    Microsoft Store
                  </h3>
                  <p className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
                    Product ID: 9NRKBTCCZWJ1
                  </p>
                </div>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  Install directly from the official Microsoft Store with automatic Store-managed updates and verified Windows packaging.
                </p>

                <div className="space-y-1.5 text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--paper-border-subtle)]">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>One-click Store app installation</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Managed updates via Microsoft Store</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Local SQLite Project Storage</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={MS_STORE_DEEP_LINK}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs bg-[var(--paper-desk)] hover:bg-[var(--paper-desk-hover)] text-[var(--ink-primary)] border border-[var(--paper-border)]"
                >
                  <Store className="w-4 h-4 text-[var(--amber-accent)]" />
                  <span>Open in Microsoft Store</span>
                </a>
                <a
                  href={MS_STORE_WEB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-1.5 py-1.5 text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--amber-accent)] transition-colors"
                >
                  <span>View on Microsoft Store Web</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Direct Windows Installer Cards */}
            {windowsPackages.map((pkg, i) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={i}
                  className={`p-6 rounded-2xl border flex flex-col justify-between space-y-6 transition-all ${
                    pkg.recommended
                      ? 'border-[var(--amber-accent)] bg-[var(--paper-surface)] shadow-lg ring-1 ring-[var(--amber-accent)]/30'
                      : 'border-[var(--paper-border)] bg-[var(--paper-surface)] shadow-xs hover:border-[var(--amber-accent)]/50'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[var(--paper-desk)] border border-[var(--paper-border-subtle)] flex items-center justify-center text-[var(--amber-accent)]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span
                        className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                          pkg.recommended
                            ? 'bg-[var(--amber-soft)] text-[var(--amber-accent)] border border-[var(--amber-soft-border)]'
                            : 'bg-[var(--paper-desk)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif-novel text-xl font-bold text-[var(--ink-primary)]">
                        {pkg.title}
                      </h3>
                      <p className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
                        {pkg.file} • {pkg.size}
                      </p>
                    </div>

                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {pkg.desc}
                    </p>

                    <div className="space-y-1.5 text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--paper-border-subtle)]">
                      <div className="flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Windows 10 / 11 (64-bit x64 & ARM64)</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Registers <code className="font-mono text-[10px]">writein://</code> protocol</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Local SQLite Project Storage</span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={pkg.href}
                    download={pkg.file}
                    className={`w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs ${
                      pkg.recommended
                        ? 'bg-[var(--amber-accent)] hover:bg-[var(--amber-accent-hover)] text-white'
                        : 'bg-[var(--paper-desk)] hover:bg-[var(--paper-desk-hover)] text-[var(--ink-primary)] border border-[var(--paper-border)]'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {pkg.ext}</span>
                  </a>
                </div>
              );
            })}
          </div>
        )}

        {/* macOS Downloads */}
        {activePlatform === 'macos' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl border border-amber-500/35 bg-amber-500/10 flex items-start space-x-3 text-xs text-[var(--ink-secondary)]">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  Untested Alpha / Beta Release — macOS (10.13 High Sierra or Later)
                </p>
                <p className="leading-relaxed">
                  macOS builds are compiled via CI and have not been tested on physical Apple hardware yet. Please treat these packages as <strong>alpha/beta</strong>. Because they use ad-hoc signing, macOS Gatekeeper may require right-clicking the app and choosing <strong>Open</strong> on first launch.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {macosPackages.map((pkg, i) => {
                const Icon = pkg.icon;
                return (
                  <div
                    key={i}
                    className={`p-6 rounded-2xl border flex flex-col justify-between space-y-6 transition-all ${
                      pkg.recommended
                        ? 'border-[var(--amber-accent)] bg-[var(--paper-surface)] shadow-lg ring-1 ring-[var(--amber-accent)]/30'
                        : 'border-[var(--paper-border)] bg-[var(--paper-surface)] shadow-xs hover:border-[var(--amber-accent)]/50'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[var(--paper-desk)] border border-[var(--paper-border-subtle)] flex items-center justify-center text-[var(--amber-accent)]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span
                          className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                            pkg.recommended
                              ? 'bg-[var(--amber-soft)] text-[var(--amber-accent)] border border-[var(--amber-soft-border)]'
                              : 'bg-[var(--paper-desk)] text-[var(--ink-muted)]'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif-novel text-xl font-bold text-[var(--ink-primary)]">
                          {pkg.title}
                        </h3>
                        <p className="text-xs font-mono text-[var(--ink-muted)] mt-0.5 break-all">
                          {pkg.file}
                        </p>
                      </div>

                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {pkg.desc}
                      </p>

                      <div className="space-y-1.5 text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--paper-border-subtle)]">
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{pkg.arch}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>macOS 10.13 High Sierra or later</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Local SQLite Project Storage</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={pkg.href}
                      download={pkg.file}
                      className={`w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs ${
                        pkg.recommended
                          ? 'bg-[var(--amber-accent)] hover:bg-[var(--amber-accent-hover)] text-white'
                          : 'bg-[var(--paper-desk)] hover:bg-[var(--paper-desk-hover)] text-[var(--ink-primary)] border border-[var(--paper-border)]'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>Download {pkg.ext}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Linux Downloads */}
        {activePlatform === 'linux' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl border border-amber-500/35 bg-amber-500/10 flex items-start space-x-3 text-xs text-[var(--ink-secondary)]">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  Untested Alpha / Beta Release — Linux (x86_64 / amd64)
                </p>
                <p className="leading-relaxed">
                  Linux builds are compiled via CI and have not been tested on physical Linux machines yet. Please treat these packages as <strong>alpha/beta</strong>. Requires <code className="font-mono text-[11px]">libwebkit2gtk-4.1-0</code> and <code className="font-mono text-[11px]">xdg-utils</code>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {linuxPackages.map((pkg, i) => {
                const Icon = pkg.icon;
                return (
                  <div
                    key={i}
                    className={`p-6 rounded-2xl border flex flex-col justify-between space-y-6 transition-all ${
                      pkg.recommended
                        ? 'border-[var(--amber-accent)] bg-[var(--paper-surface)] shadow-lg ring-1 ring-[var(--amber-accent)]/30'
                        : 'border-[var(--paper-border)] bg-[var(--paper-surface)] shadow-xs hover:border-[var(--amber-accent)]/50'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[var(--paper-desk)] border border-[var(--paper-border-subtle)] flex items-center justify-center text-[var(--amber-accent)]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span
                          className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                            pkg.recommended
                              ? 'bg-[var(--amber-soft)] text-[var(--amber-accent)] border border-[var(--amber-soft-border)]'
                              : 'bg-[var(--paper-desk)] text-[var(--ink-muted)]'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif-novel text-xl font-bold text-[var(--ink-primary)]">
                          {pkg.title}
                        </h3>
                        <p className="text-xs font-mono text-[var(--ink-muted)] mt-0.5 break-all">
                          {pkg.file}
                        </p>
                      </div>

                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {pkg.desc}
                      </p>

                      <div className="space-y-1.5 text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--paper-border-subtle)]">
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Architecture: {pkg.arch}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Requires <code className="font-mono text-[10px]">libwebkit2gtk-4.1-0</code></span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Local SQLite Project Storage</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={pkg.href}
                      download={pkg.file}
                      className={`w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs ${
                        pkg.recommended
                          ? 'bg-[var(--amber-accent)] hover:bg-[var(--amber-accent-hover)] text-white'
                          : 'bg-[var(--paper-desk)] hover:bg-[var(--paper-desk-hover)] text-[var(--ink-primary)] border border-[var(--paper-border)]'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>Download {pkg.ext}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Security & System Requirements Note */}
        <div className="p-4 rounded-xl border border-[var(--paper-border-subtle)] bg-[var(--paper-desk)]/50 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--ink-muted)] gap-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Cryptographically signed with Minisign SHA-256 • 100% Offline SQLite Storage</span>
          </div>

          <a
            href="https://github.com/carlodandan/writein/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-[var(--ink-secondary)] hover:text-[var(--amber-accent)] font-semibold shrink-0"
          >
            <span>View All GitHub Releases</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
};
