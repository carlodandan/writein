# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [4.4.0] - 2026-12-28

### Added
- **WCAG Accessibility Suite (Phases 1–3)**:
  - **Foundation**: Global `:focus-visible` keyboard focus rings, `"Skip to main content"` navigation link, semantic ARIA landmarks (`header`, `nav`, `main`, `aside`, `footer`), `role="toolbar"` with `aria-label` and `aria-pressed` states in `EditorToolbar`, `aria-live` autosave/error announcements in `EditorStatus`, and OS `prefers-reduced-motion` / `prefers-contrast` support.
  - **Keyboard & Screen Reader Parity**: Reusable `useAccessibleDialog` hook (focus trapping, `Escape` dismissal, trigger focus restoration) wired into `CreateProjectModal`, `ProjectListModal`, `GlobalSearchModal`, `CompileModal`, and `EditorPreferencesPanel`; ARIA tree navigation (`Enter`/`Space`/`Arrow`/`F2`) and keyboard/menu reordering (`Alt+↑`/`Alt+↓`) in `ManuscriptTree`; and keyboard node nudging plus an accessible **List View** table toggle in `CharacterRelationshipMap`.
  - **Writer Accessibility Preferences**: WCAG AAA **High-Contrast Mode** (Light & Dark) in `SettingsView`, **Dyslexia-Friendly Reading Mode** (humanist typeface, wider letter & word spacing, left-aligned prose) in `EditorPreferencesPanel`, and offline **Read-Aloud Proofreading** powered by the Web Speech API (`useReadAloud`).
- **Always-On First-Line Paragraph Indentation**: Enforced standard novel first-line indentation (`text-indent: 2em`) across the manuscript editor (`.ProseMirror p`) and compiled HTML exports, matching `.docx` compilation while exempting blockquotes, list items, centered/right-aligned text, and placeholders.
- **Microsoft Store & MSIX Packaging**: Added MSIX packaging support via `winapp` CLI (`Package.appxmanifest`, Store `Assets/`, `pnpm pack:msix`) and `PRIVACY.md`.
- **Brand Documentation (`docs/BRAND.md`)**: Documented official `#233D59` color tokens, WCAG contrast ratios, typography, UI principles, and visual assets.
- **Website Multi-Platform Downloads & Authentic Simulator**: Added Microsoft Store deep link (`ms-windows-store://`) and Web Store option alongside macOS & Linux Alpha/Beta one-click downloads, rebuilt `InteractiveDeskDemo` to mirror the real desktop UI (including interactive SVG relationship web and live compiler), added CSP header and full AI crawler coverage, and generated evergreen `1200×630` `og-image.webp`.

### Changed
- **Brand Color System (`#233D59` Deep Ink Navy)**: Replaced the legacy amber palette across the desktop app (`src/App.css`), splashscreen (`splashscreen.html`), character role styling (`relationshipGraph.ts`), and website (`website/src/index.css`) with `#233D59` (light) / `#4F7CAC` (dark) paired with clean neutral white and charcoal-black surfaces.
- **Minimal Editorial UI Overhaul**: Streamlined `HeaderBar`, `Sidebar`, `Inspector`, `StatusBar`, `EditorStatus`, `ProjectHomeView`, `SettingsView`, `Characters`, `Locations`, `Worldbuilding`, `WritingGoals`, and `Statistics`—removing decorative colored icon boxes, oversized empty-state icons, and redundant icon prefixes while preserving 100% of functionality.

### Fixed
- **Editor Paragraph Spacing & Typography Inheritance**: Added explicit `.ProseMirror` prose and paragraph spacing styles (`.editor-spacing-normal` / `.editor-spacing-wide`), wired `paragraphSpacingClass` into `Editor.tsx`, and removed hardcoded `font-serif-novel text-base leading-relaxed` overrides so user typography preferences apply accurately.
- **Clipboard & Paste Handling**: Added capture-phase `Ctrl+Shift+V` detection and `handlePaste` plain-text support (inline single-line and multi-line paragraph insertion), prevented duplicate text from nested blocks (`<blockquote><p>`, `<li><p>`) in `convertHtmlToPlainParagraphs`, and normalized Google Docs/Word bold/italic spans in `keep-format` mode.
- **MSIX Manifest Metadata**: Corrected display and publisher name properties in `Package.appxmanifest`.

---

## [4.3.1] - 2026-11-13

### Added
- **Multi-Platform Desktop Support & Release Matrix**: Expanded GitHub Actions CI/CD release workflow to build native desktop packages for macOS (Apple Silicon `aarch64` and Intel `x86_64`) and Linux (Ubuntu 22.04 LTS `.deb` and `.AppImage`), alongside Windows x64 installers.
- **Platform-Aware Desktop Shortcuts**: Desktop header bar dynamically displays `⌘K` on macOS and `Ctrl K` on Windows and Linux for global search.
- **Cross-Platform OS Shell Handlers**: Integrated native attachment opening and file reveals for macOS (`open`, `open -R`), Linux (`xdg-open`), and Windows.
- **Branch-Aware Staging Release Tags**: Automated GitHub Actions staging workflow formatting release tags as `staging-__VERSION__` and marking staging releases as prereleases.
- **Web SEO & Discovery Metadata**: Added automated `sitemap.xml` and `robots.txt` generation via `vite-plugin-sitemap`, enhanced OpenGraph & JSON-LD schema metadata, and machine-readable LLM indexing files (`llms.txt`, `llms-full.txt`).

### Security
- **Attachment Opener Hardening**: Replaced shell command processor execution (`cmd.exe /c start`) with `tauri_plugin_opener` (`app.opener().open_path`) to prevent command injection and unquoted argument exploitation.
- **File & Extension Blocklist**: Enforced regular file validation (`path.is_file()`) and blocked dangerous executable and script file types (`.exe`, `.bat`, `.cmd`, `.ps1`, `.vbs`, `.js`, `.msi`, `.scr`, etc.) from being opened via attachments.
- **Strict Content Security Policy (CSP)**: Added strict CSP in `tauri.conf.json` restricting `script-src` to `'self'`, permitting Google Fonts typography and the Cloudflare Workers transfer relay, while securing IPC and asset protocols.
- **Clipboard Paste Sanitization**: Hardened `keep-format` paste behavior in `pasteSanitizer.ts` to actively neutralize executable markup (`<script>`, `<iframe>`, `<object>`, `<embed>`, `<meta>`, `<link>`, `<form>`, `<svg>`, `<math>`), inline `on*` event handlers, and `javascript:`, `vbscript:`, and `data:` URIs while preserving formatting.
- **Deep Link Parameter Validation**: Enforced strict alphanumeric regex validation on incoming `writein://open?id=` and `writein://tab` / `writein://navigate` parameters to mitigate path traversal and injection risks.

### Changed
- **Linux WebKitGTK Dependency**: Updated package dependencies in `tauri.conf.json` to require modern `libwebkit2gtk-4.1-0` for Linux desktop packages.
- **Node.js Environment**: Updated project Node.js engine target to 24.22.1 (`.node-version`).
- **Documentation Synchronization**: Updated `README.md`, `docs/ARCHITECTURE.md`, `docs/API.md`, and `docs/TUTORIAL.md` with multi-platform paths, dependencies, and Linux folder reveal behaviors.

### Fixed
- **Download Asset Link Casing**: Standardized download asset casing and links across the landing page.
- **Test Runner Scoping**: Isolated Vitest test discovery in `vite.config.ts` to `src/**/*.{test,spec}.{ts,tsx}`.

---

## [4.3.0] - 2026-10-02

### Added
- **In-App "What's New" Changelog**: Interactive release notes modal dialog displayed automatically on startup when launching a newly installed version, with suppression options and on-demand review in Settings.
- **Accessible Modal Implementation**: Modal dialog includes `role="dialog"`, `aria-modal="true"`, bidirectional Tab / Shift-Tab focus trapping, trigger focus restoration upon closing, and Escape key dismissal.
- **Brand Identity & Header Icon**: Integrated official high-resolution `writeicon.png` into desktop HeaderBar and startup splashscreen.
- **Changelog Settings Card**: Added dedicated "Release Notes & What's New" card in `Preferences & Settings` (`SettingsView`).

### Changed
- **Version Bump to 4.3.0**: Synchronized version across desktop app, Tauri configuration, Cargo manifests, splashscreen, and website.
- **Clean Editorial Design**: Refined modal typography and removed extraneous decorative icons for a distraction-free, bookish aesthetic matching Warm Paper and Midnight Ink themes.
- **Website Features Showcase**: Streamlined showcase to 3 key features with expandable view and added End-to-End Encrypted Device Transfer FAQ.

---

## [4.2.1] - 2026-09-30

### Fixed
- **Desktop Environment Detection**: Corrected Vite's `envPrefix` in `vite.config.ts` from `['VITE_', 'TAURI_ENV_*']` to `['VITE_', 'TAURI_ENV_']` so runtime environment variables (`TAURI_ENV_PLATFORM`) are exposed cleanly.
- **Tauri IPC Desktop Guard**: Enhanced `isDesktopTauri()` with multi-tier fallback checks (`isTauri()`, `TAURI_ENV_PLATFORM`, and non-mobile user agent validation) ensuring updater and native desktop hooks initialize reliably.

### Changed
- **Packaging Metadata**: Standardized application `productName` to **WriteIn** across `package.json` and `tauri.conf.json`.
- **Installer Settings**: Added official publisher metadata, copyright notice, category (`Productivity`), application descriptions, custom installer icon, and English language specification for Windows NSIS and MSI installers.
- **Website Downloads**: Updated landing page download links and version badges to point directly to `v4.2.1` release assets.

---

## [4.2.0] - 2026-09-29

### Added
- **Zero-Knowledge Device Transfer**: End-to-end encrypted device-to-device library migration across desktop PCs:
  - Ephemeral 10-minute pairing codes (`XXXX-XXXX`).
  - Client-side Web Crypto pipeline (ECDH P-256 key agreement, HKDF-SHA256 key derivation, AES-256-GCM authenticated encryption).
  - SHA-256 package checksum verification for tamper detection.
  - Conflict-safe, atomic SQLite import transactions (`[Title] (Transferred)` renaming).
  - `DeviceTransferView` in `Settings > Devices` with real-time stage progression and transfer audit history.
- **Transfer Audit Table**: SQLite Migration 006 adding `transfer_logs` table.
- **Development Relay Switcher**: Added dev-mode relay switcher allowing local relay testing (`127.0.0.1:8787`) alongside production Cloudflare Worker.

### Fixed
- **CSPRNG Hardening (CWE-338)**: Replaced pseudo-random math calls with cryptographically secure random number generators (`crypto.getRandomValues`) for session tokens, mock IDs, and fallback device identifiers.
- **Transfer Relational Integrity**: Attachment IDs and foreign keys are dynamically remapped during library import to guarantee integrity.
- **Cancellation Safety**: Immediate invalidation of session credentials and local buffers upon user cancellation.

### Security
- Rotated minisign signing keys for the Tauri v2 auto-updater.

---

## [4.1.0] - 2026-09-26

### Added
- **Smart Paste Sanitization**: Configurable paste behavior in Editor Preferences (`match-style`, `keep-format`, `plain-text`), stripping external fonts, inline styles, and CSS while preserving semantic formatting.
- **Plain Text Shortcut**: Supported `Ctrl + Shift + V` for instant plain-text paste.
- **Character Relationship Presets**: Added expanded relationship options (`Friend`, `Ex-Partner`, `Rival`, `Mentor`, etc.).

### Fixed
- **Cursor Jumping on Auto-Save**: Guarded TipTap `setContent` during background autosave passes to prevent cursor jump to document end.
- **Manuscript Word Count Bleed**: Isolated dirty state and word count propagation during rapid chapter navigation.

---

## [4.0.0] - 2026-09-26

### Added
- **MS Word (.docx) Compilation**: Industry-standard manuscript compilation engine generating compliant Office Open XML packages (1-inch margins, 12pt Times New Roman, 1.5 line spacing, 0.5-inch paragraph indents, front-matter title page, and scene breaks).
- **Intelligent Manuscript Importer**: Automatic parsing of text and Markdown files with chapter heading detection.
- **Project Trash Can**: Non-destructive deletion with serialized JSON snapshots and atomic restoration.
- **Project Backups**: One-click `.writein` compressed archive export and import.

---

## [3.0.0] - 2026-09-25

### Added
- **Writing Goals & Streaks**: Daily, chapter, and overall project word targets with completion streaks and progress rings.
- **Writing Sessions & Velocity**: Real-time interval tracking computing duration, net words written, and words-per-minute velocity.
- **Document Version History**: Capture immutable manuscript snapshots, inspect side-by-side diffs, and restore earlier drafts.
- **Writing Sessions Migration**: SQLite Migration 005 adding `writing_sessions` table.

---

## [2.0.0] - 2026-09-22

### Added
- **Tauri v2 Auto-Updater**: Background update detection on startup, manual preferences check, and minisign cryptographic verification.
- **Automated Version Tooling**: `scripts/set-version.ps1` and `pnpm version:set` with UTF-8 encoding protection and SemVer validation.
- **Deep Linking Protocol**: Custom `writein://` URI scheme registration for desktop launching and external integrations.

---

## [1.0.0] - 2026-09-20

### Added
- Initial public release of WriteIn desktop studio.
- Complete three-pane writer's desk layout with Warm Paper and Midnight Ink themes.
- Manuscript hierarchy tree (Parts, Chapters, Scenes) with drag-and-drop reordering.
- Rich prose editor powered by TipTap and ProseMirror with 1,000ms debounced autosave.
- Story Bible (Character dossiers, SVG relationship graph, location dossiers, 9-domain lore encyclopedia).
- Narrative timeline with custom fantasy calendar labels and participant junctions.
- Writer's notebook scratchpad with categorization and pinning.
- Project-wide global search (`Ctrl + K`) with keyword highlighting.
- Local SQLite database architecture with WAL mode and foreign key cascades.
