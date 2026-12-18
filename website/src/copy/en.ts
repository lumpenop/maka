/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import type { Copy } from './types';

export const incubatorDisclaimer =
  'Apache Maka is an effort undergoing incubation at The Apache Software Foundation (ASF), sponsored by the Apache Incubator PMC. Incubation is required of all newly accepted projects until a further review indicates that the infrastructure, communications, and decision making process have stabilized in a manner consistent with other successful ASF projects. While incubation status is not necessarily a reflection of the completeness or stability of the code, it does indicate that the project has yet to be fully endorsed by the ASF.';

export const en: Copy = {
  locale: 'en',
  langLabel: 'EN',
  siteName: 'Apache Maka (Incubating)',
  positioning:
    'Apache Maka (Incubating) is a local-first, native AI agent workspace powered by one Rust + NSH engine across desktop (zero Electron), iOS, pixel terminal, and Web.',
  theme: {
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },
  sceneAlt:
    'Dark-mode screenshot of the native Apache Maka desktop workbench showing project conversations, live tool execution results, a latency benchmark table, and model controls.',
  nav: {
    features: 'Features',
    downloads: 'Downloads',
    community: 'Community',
    security: 'Security',
    asf: 'ASF',
    getMaka: 'Download',
    menu: 'Menu',
  },
  hero: {
    eyebrow: 'Apache Incubator Podling · Local-First · Zero Electron',
    headline: ['The native AI agent workspace ', 'built to run everywhere.'],
    lede: 'One local-first native engine powering macOS, Windows, and Linux desktops (zero Electron), iOS, pixel-rendered GPU terminals, and self-hosted Web — complete with your always-on partner Baka.',
    download: 'Download Maka',
    github: 'GitHub',
    fine: 'Apache-2.0 Open Source · Official signed source releases & native convenience builds',
    workbenchAlt:
      'Apache Maka native dark desktop workbench displaying project sidebar, an active agent session with tool execution and a latency comparison table, and the model composer.',
    platforms: ['macOS', 'Windows', 'Linux', 'iOS', 'Pixel Terminal', 'Self-Hosted Web'],
    stageCaption: 'Captured live from the native macOS desktop shell (zero Electron)',
  },
  workspace: {
    eyebrow: 'Meet Your Workspace',
    h2: 'Built for real daily work, not chat tabs.',
    lede: 'An always-on personal partner, a native code & document stage where anything can be highlighted and asked about, and a fast local knowledge & productivity suite.',
    baka: {
      eyebrow: '01 · Meet Baka — Your Always-On Personal Partner',
      h3: 'Delegate big goals once. Step in only when a real decision needs you.',
      p: 'Baka stays online with persistent memory and personality. It breaks complex work across parallel specialist sessions in the background, watches for important changes proactively, and pings you with crisp one-click decision cards across desktop and six messaging apps.',
      highlights: [
        {
          title: 'Parallel background delegation',
          detail: 'Splits big requests across specialized background sessions so research, coding, and verification happen simultaneously.',
        },
        {
          title: 'Structured one-click decisions',
          detail: 'No walls of noisy status text — when your sign-off matters, Baka surfaces a clean action card you can approve in a tap.',
        },
        {
          title: 'Proactive check-ins & 6 IM channels',
          detail: 'Watches recurring priorities in the background and stays reachable from Feishu, DingTalk, WeChat, Slack, Discord, and Telegram.',
        },
      ],
      cardHeader: 'Baka · Waiting on your call',
      cardBadge: '3 specialists finished',
      cardTitle: 'Ready to cut v0.4.0 release candidate?',
      cardBody: 'Security audit passed (0 blockers), changelog drafted, and desktop + iOS installers are green.',
      cardActions: ['Approve & publish RC', 'Inspect diff first'],
      channelsLabel: 'Always reachable on 6 messaging apps',
      channels: ['Feishu', 'DingTalk', 'WeChat', 'Slack', 'Discord', 'Telegram'],
    },
    stage: {
      eyebrow: '02 · The Right-Hand Stage',
      h3: 'Half an IDE, full Office reader — highlight anything to ask directly.',
      p: 'Open code with go-to-definition and references, review Git diffs and PRs inline, edit Markdown with live Mermaid diagrams, browse paginated CSV/Excel tables, inspect native .docx and PDFs, or watch the agent’s live terminal — all without leaving Maka.',
      formats: [
        { name: 'Code & Navigation', detail: 'Go to definition & references' },
        { name: 'Git Diff & PR Review', detail: 'Inline comments & hunks' },
        { name: 'Markdown & Mermaid', detail: 'Editable live diagrams' },
        { name: 'Excel & CSV Tables', detail: 'Paginated large sheets' },
        { name: 'Native DOCX & PDF', detail: 'Zero external viewer needed' },
        { name: 'Live Agent Terminal', detail: 'Real-time command view' },
      ],
      quoteCalloutLabel: 'Cross-format select & ask — exact line, page, or cell range attached automatically',
      quotes: ['router.rs · L42–68', 'Q3-Report.pdf · p.14', 'Revenue.xlsx · B4:E19'],
      quoteAction: 'Ask with exact context →',
    },
    daily: {
      eyebrow: '03 · Local Notes & Global Productivity Suite',
      h3: 'Your knowledge base and Raycast-class launcher, built right in.',
      p: 'Capture ideas in local Notes with whiteboards, math formulas, Mermaid, and live interactive charts — and reach quick tools from anywhere on your machine with one shortcut.',
      notesTitle: 'Local Notes with Diff Approval',
      notesBody: 'Let agents draft or polish notes, then accept or reject every change line-by-line before anything touches your vault.',
      notesTags: ['Whiteboards', 'Math Formulas', 'Mermaid & Charts', 'Accept / Reject Diffs'],
      launcherTitle: 'Global Floating Launcher',
      launcherBody: 'Summon instant Q&A, searchable clipboard history, voice dictation, and native screenshots with annotations and pin-to-desktop.',
      launcherTags: ['Quick Ask', 'Clipboard History', 'Voice Dictation', 'Annotated & Pinned Shots'],
    },
  },
  beyond: {
    eyebrow: 'Built Different',
    h2: 'What sets Maka miles ahead of chat wrappers.',
    lede: 'Native interactive UI without a WebView, seamless background memory and model handoffs, zero-token event triggers, pixel-grade terminals, and encrypted multi-machine control you fully own.',
    nativeUi: {
      eyebrow: '04 · Zero-WebView Native UI & Live Re-Theming',
      h3: '63 native interactive components — and an app you can restyle in one sentence.',
      p: 'Agents render real GPU-accelerated sliders, calculators, sortable tables, and vector charts (automatically adapting to crisp Braille charts in plain terminals). Describe any vibe to preview and apply a whole new light & dark design system in one click — or change app settings via chat with a red/green diff approval card.',
      themePrompt: '“Give Maka a warm late-night café look with lifted cards and soft amber accents.”',
      themeBadge: 'Live Theme Preview · Light & Dark',
      applyLabel: 'Apply to app',
      presets: [
        { name: 'Paper', bg: '#f3ebe0', fg: '#2b211b', accent: '#9a4a2a' },
        { name: 'Morandi', bg: '#262b28', fg: '#e6ece8', accent: '#8ca89a' },
        { name: 'Terminal', bg: '#111611', fg: '#a8f0a8', accent: '#f5b841' },
        { name: 'Blueprint', bg: '#16253b', fg: '#e5f0ff', accent: '#58a6ff' },
      ],
      diffStatus: 'Chat-driven settings changes always present a red/green diff card before saving.',
      tags: ['63 Native UI Components', 'Braille Terminal Fallback', 'One-Click App Themes', 'Layered Prompts & Roles'],
    },
    longRun: {
      eyebrow: '05 · Effortless Long Sessions & Zero-Token Automation',
      h3: 'Never stall on context limits. Never burn tokens watching idle feeds.',
      p: 'Before a long conversation hits its window limit, Maka quietly compacts history in the background without freezing your flow — while keeping every original quote and attachment recallable. Agents can switch models mid-task as work shifts phases, and JS / Python script triggers watch for real changes at zero model cost before waking a single agent.',
      handoffLabel: 'Silent Background Compaction & Live Model Handoff',
      handoffSteps: [
        { title: 'Deep Reasoning Model', detail: 'Maps the architecture and edge cases' },
        { title: 'Silent Background Compact', detail: 'Runs ahead of the limit — zero spinner freeze' },
        { title: 'Automatic Model Switch', detail: 'Hands off a clean checkpoint mid-session' },
        { title: 'Fast Execution Model', detail: 'Ships code while full history stays recallable' },
      ],
      autoLabel: 'Zero-Token Event-Driven Automation (JS & Python Sandboxes)',
      autoFlow: ['Sandbox Watch ($0 LLM)', 'Real Change Found', 'Wake Parallel Agents', 'Notify You When Done'],
      status: 'Original messages and attachments stay searchable across the full history even after compaction.',
    },
    openCollab: {
      eyebrow: '06 · Rooms, Parallel Workers & Open Portability',
      h3: 'Collaborate in Rooms. Mix engines freely. Bring your history with you.',
      p: 'Coordinate people and multiple agents in shared Rooms with @mentions, replies, and pins, or fan out isolated Git worktree workers in parallel. Import your existing conversation history in one click, run multiple coding agents side-by-side in one window, and steer mid-run anytime.',
      highlights: [
        {
          title: 'Multi-party Rooms & Isolated Worktrees',
          detail: 'Bring humans and specialist agents together, or dispatch parallel coding branches that never dirty your working tree.',
        },
        {
          title: 'Mix Engines & Steer Mid-Flight',
          detail: 'Connect 70+ model providers or run Claude Code, OpenAI Codex, and Antigravity in one window — interrupt and redirect anytime.',
        },
        {
          title: 'Real-World Browser & Desktop Action',
          detail: 'Plug in MCP tools, bidirectional ACP agents, Chrome Browser Connector, and macOS desktop automation.',
        },
      ],
      imageAlt:
        'Apache Maka desktop workbench displaying the Parallel worktree audit session with three active subagents listed in the top dropdown.',
      importStripLabel: 'One-click lossless history import',
      importSources: ['Claude Code', 'OpenAI Codex', 'OpenCode'],
    },
    infra: {
      eyebrow: '07 · Native Multi-Device, Encrypted Peers & True OS Sandboxes',
      h3: 'Pixel-grade terminals, encrypted cross-machine control, and kernel-enforced safety.',
      p: 'Run the exact same workspace across desktop, mobile, browser, and GPU terminals — link every computer you own over encrypted P2P links, or self-host the entire relay and server stack under your own keys.',
      surfaces: {
        title: 'Every Screen Native — Including Pixel GPU Terminals',
        body: 'Zero-Electron native apps for macOS, Windows, and Linux (close the window and background runs keep going), plus iOS, self-hosted Web, and pixel-rendered terminal UIs on WezTerm, Kitty, and Ghostty.',
        items: [
          'macOS, Windows & Linux native desktops (background runs survive window close)',
          'Pixel-level graphical workbench inside WezTerm, Kitty, and Ghostty',
          'iOS app and self-hosted Web sharing the exact same live workspace',
        ],
      },
      security: {
        title: 'Encrypted Multi-Machine Peers, Self-Hosting & OS Sandboxes',
        body: 'Connect machines directly over P2P QUIC with automatic encrypted relay fallback, self-host your own Server and ciphertext-only Relay, and confine agent commands inside real OS-kernel sandboxes.',
        items: [
          'Direct P2P QUIC multi-machine control — zero SSH or remote desktop juggling',
          'Self-hosted Server & zero-knowledge encrypted Relay for full data sovereignty',
          'True OS sandboxes: macOS Seatbelt, Linux bubblewrap + seccomp, Windows low-privilege accounts',
        ],
      },
      strip: [
        'Zero Electron',
        'WezTerm / Kitty / Ghostty Pixels',
        'P2P QUIC & Self-Hosted Encrypted Relay',
        'Seatbelt · bubblewrap + seccomp · Windows Low-Privilege',
      ],
    },
  },
  get: {
    h2: 'Start using Apache Maka',
    p: 'Pick the path that fits you best — signed official Apache source releases and native convenience installers are kept clearly separated.',
    installers: {
      title: 'Desktop & Mobile Installers',
      body: 'Ready-to-run macOS .dmg, Windows installer, Linux archives, and iOS Nightly .ipa.',
      note: 'Convenience builds · Not ASF release',
    },
    cli: {
      title: 'CLI & Terminal Workbench',
      body: 'Install globally via npm i -g @maka-agent/cli for terminal workflows and headless runs.',
      note: 'Preview · Not ASF release',
    },
    releases: {
      title: 'Official Apache Releases',
      body: 'Download the signed source release from ASF mirrors and verify with KEYS and SHA-512.',
      note: 'KEYS · SHA-512 · .asc',
    },
  },
  footer: {
    foundation: 'Foundation',
    incubator: 'Incubator',
    conduct: 'Code of Conduct',
    license: 'License',
    events: 'Events',
    privacy: 'Privacy',
    security: 'Security',
    sponsorship: 'Sponsorship',
    thanks: 'Thanks',
    disclaimer: incubatorDisclaimer,
    trademark:
      'Copyright © 2026 The Apache Software Foundation, licensed under the Apache License, Version 2.0. Apache Maka, Apache Incubator, Apache and the Apache feather logo are trademarks of The Apache Software Foundation.',
  },
  downloads: {
    title: 'Downloads',
    lede: 'The signed source archive is the official Apache Software Foundation release. Desktop installers, CLI packages, and nightlies below are convenience builds and clearly marked as such.',
    onThisPage: 'On this page',
    copy: 'Copy',
    copied: 'Copied',
    status: {
      h3: 'Current availability',
      release: { label: 'Official ASF Release' },
      installers: {
        label: 'Desktop Installers',
        value: 'macOS (.dmg), Windows (.exe), and Linux (.tar.gz) for 0.3.0.',
        note: 'Convenience build',
      },
      nightly: {
        label: 'CLI & Nightly (incl. iOS)',
        value: 'npm i -g @maka-agent/cli and latest desktop + iOS .ipa builds.',
        note: 'Preview',
      },
    },
    releases: {
      h2: 'Official Apache source releases',
      badge: 'Official ASF Release',
      p: 'The signed source tarball is the official Apache Maka (Incubating) release. Download the archive through the ASF mirror selector and verify its checksum and PGP signature directly from downloads.apache.org.',
      checksum: 'SHA-512',
      signature: 'Signature',
      archiveNote: 'Earlier releases are archived at',
    },
    verify: {
      h2: 'Verify the release',
      p: 'Always verify the PGP signature and SHA-512 checksum against the official ASF distribution directory before using a release archive.',
      keys: 'Step 1: Import release signing keys',
      signature: 'Step 2: Verify the PGP signature',
      checksum: 'Step 3: Check the SHA-512 checksum',
    },
    convenience: {
      h2: 'Convenience builds (Desktop, CLI & Nightly)',
      note: 'Convenience builds — not official ASF releases',
      p: 'Prebuilt desktop installers, the global CLI package, and nightly snapshots (including iOS) are provided as convenience binaries for fast setup. They are not official Apache Software Foundation releases.',
      macos: {
        title: 'macOS (Apple Silicon)',
        detail: 'Native Metal desktop app (.dmg) for macOS arm64.',
        action: 'Download Maka-0.3.0-macos-arm64.dmg',
      },
      windows: {
        title: 'Windows (x64)',
        detail: 'Native desktop installer (-setup.exe) for Windows x64.',
        action: 'Download Maka-0.3.0-windows-x64-setup.exe',
      },
      linux: {
        title: 'Linux (x64 & arm64)',
        detail: 'Prebuilt native desktop & CLI tarballs for modern Linux.',
        x64: 'Linux x64 (.tar.gz)',
        arm64: 'Linux arm64 (.tar.gz)',
      },
      cli: {
        title: 'CLI & Terminal Workbench',
        detail: 'Global npm package that launches the native Rust CLI and graphical terminal workbench.',
        commandLabel: 'Install Maka CLI globally',
      },
      nightly: {
        title: 'Nightly builds (Desktop & iOS .ipa)',
        detail: 'Latest automated builds from main, including Maka-nightly-ios-arm64.ipa alongside desktop updates.',
        action: 'View Nightly releases on GitHub',
      },
    },
  },
  browserConnectorPrivacy: {
    title: 'Maka Browser Connector Privacy Policy',
    lede: 'How the Maka Browser Connector Chrome extension handles browser data locally with Apache Maka (Incubating).',
    onThisPage: 'On this page',
    meta: {
      h3: 'Scope',
      extension: { label: 'Extension', value: 'Maka Browser Connector' },
      itemId: { label: 'Chrome Web Store ID', value: 'hpmobaogfkdhjgnhgollmjijdopkepni' },
      updated: { label: 'Last updated', value: '2026-12-17' },
    },
    overview: {
      h2: 'Overview',
      paragraphs: [
        'This privacy policy applies specifically to the Maka Browser Connector browser extension (Chrome Web Store ID: hpmobaogfkdhjgnhgollmjijdopkepni), distributed for use with Apache Maka (Incubating).',
        'Maka Browser Connector acts solely as a local transport bridge between your Chromium-based browser and the Apache Maka desktop or CLI runtime installed on the same machine. The extension itself does not operate any cloud backend, account system, analytics, or telemetry service.',
      ],
    },
    data: {
      h2: 'Data the extension accesses',
      intro:
        'Only while the extension is enabled and connected to a local Apache Maka runtime via Chrome Native Messaging, the extension accesses the following browser data:',
      items: [
        'Open tab metadata (tab IDs, titles, URLs, active/pinned state, and tab group membership) when queried by your local Maka session, plus tab-removal events while connected so Maka can keep attached tab state accurate.',
        'Web page content of tabs explicitly attached by Maka, including visible DOM/accessibility structure, viewport screenshots, script evaluation results, and browser interaction events required to observe and control the page.',
        'Browser download metadata (download ID, URL, final URL, local file path, MIME type, state, error, byte counts, and timestamps) both when queried and via browser download lifecycle events while connected, so Maka can track and locate completed downloads.',
      ],
    },
    flow: {
      h2: 'Local-only processing and storage',
      paragraphs: [
        'All data accessed by Maka Browser Connector is transmitted exclusively over Chrome Native Messaging (host name: org.apache.maka.browser_connector) to the Apache Maka process running locally on your computer.',
        'The extension makes no external HTTP, WebSocket, or third-party network requests, contains no advertising or analytics SDKs, and does not send, log, or store your browsing data on servers controlled by the developers or any third party.',
        'If you configure your local Apache Maka application to connect to an external AI model provider, any data sent to that provider is governed by your local Maka settings, permissions, and that provider’s own terms — not transmitted by this extension.',
      ],
    },
    permissions: {
      h2: 'Why each permission is requested',
      intro: 'Maka Browser Connector requests only the browser permissions required for local automation:',
      items: [
        {
          name: 'nativeMessaging',
          purpose: 'Connects directly to the locally installed Apache Maka executable (org.apache.maka.browser_connector).',
        },
        {
          name: 'tabs',
          purpose: 'Lists open tabs, opens or switches tabs, and attaches to user-selected tabs.',
        },
        {
          name: 'tabGroups',
          purpose: 'Organizes tabs opened or controlled by Maka into a clearly labeled tab group.',
        },
        {
          name: 'debugger',
          purpose: 'Uses the Chrome DevTools Protocol (CDP) on attached tabs to capture screenshots, read visible DOM structure, and dispatch user-requested input.',
        },
        {
          name: 'downloads',
          purpose: 'Queries browser downloads and forwards download lifecycle events over the active local Native Messaging connection so Maka can locate completed files on disk.',
        },
      ],
    },
    limitedUse: {
      h2: 'Data sharing and Chrome Web Store Limited Use',
      introBefore:
        'The use of information received from browser APIs by Maka Browser Connector adheres to the ',
      policyLinkLabel: 'Chrome Web Store User Data Policy',
      introAfter: ', including the Limited Use requirements:',
      items: [
        'We do not sell user data to anyone.',
        'We do not transfer or disclose user data to third parties, data brokers, or advertising platforms.',
        'We do not use user data for targeted advertising, user profiling, creditworthiness checks, or any purpose unrelated to the extension’s single purpose of local browser automation with Apache Maka.',
      ],
    },
    control: {
      h2: 'Retention and user control',
      paragraphs: [
        'Maka Browser Connector holds active tab attachment state only in browser memory while a connection is active. It does not maintain a remote database or persistent browsing history.',
        'You can click Cancel on Chrome’s debugging banner to detach an active tab immediately, or disable/uninstall the extension in Chrome (or exit your local Apache Maka process) at any time to stop all access.',
      ],
    },
    contact: {
      h2: 'Contact and Apache Software Foundation policy',
      pBefore: 'Questions or privacy requests regarding Maka Browser Connector can be raised on the ',
      devListLabel: 'Apache Maka dev mailing list (dev@maka.apache.org)',
      pMid: ' or via ',
      issuesLabel: 'GitHub Issues',
      pAfter: '.',
      asfBefore: 'For general Apache Software Foundation website privacy practices, see the ',
      asfLinkLabel: 'ASF Public Privacy Policy',
      asfAfter: '.',
    },
  },
};
