/**
 * Every planned page in docs/DEVELOPMENT_PLAN.md, with whether it is built yet.
 * Hubs, the home page and related-link lists read this so unbuilt pages are shown
 * as "coming soon" instead of becoming broken links. Set `live: true` when a page ships.
 */
export type Hub = 'tools' | 'mini-pc' | 'local-ai' | 'data';
export type Intent = 'tool' | 'learn' | 'compare' | 'buy' | 'data';

export interface CatalogItem {
  title: string;
  href: string;
  hub: Hub;
  intent: Intent;
  /** Short label shown on cards, e.g. GAMING, BUILD, HOMELAB. */
  tag: string;
  blurb: string;
  live: boolean;
}

export const CATALOG: CatalogItem[] = [
  // Tools
  { title: 'Sensitivity converter', href: '/tools/sens-converter/', hub: 'tools', intent: 'tool', tag: 'Gaming', blurb: 'Match your aim across Valorant, CS2, Fortnite, Apex and Overwatch 2.', live: true },
  { title: 'eDPI calculator', href: '/tools/edpi-calculator/', hub: 'tools', intent: 'tool', tag: 'Gaming', blurb: 'Your effective sensitivity and cm/360 in one number.', live: true },
  { title: 'Dead pixel test', href: '/tools/dead-pixel-test/', hub: 'tools', intent: 'tool', tag: 'Monitor', blurb: 'Full-screen solid colors to spot dead and stuck pixels.', live: true },
  { title: 'Refresh rate test', href: '/tools/refresh-rate-test/', hub: 'tools', intent: 'tool', tag: 'Monitor', blurb: 'Check the refresh rate your browser is actually getting.', live: true },
  { title: 'Double click test', href: '/tools/double-click-test/', hub: 'tools', intent: 'tool', tag: 'Mouse', blurb: 'Catch a mouse that double clicks when you click once.', live: true },
  { title: 'FPS calculator', href: '/tools/fps-calculator/', hub: 'tools', intent: 'tool', tag: 'Build', blurb: 'Measured average FPS for 48 graphics cards at 1080p, 1440p and 4K.', live: true },
  { title: 'Bottleneck calculator', href: '/tools/bottleneck-calculator/', hub: 'tools', intent: 'tool', tag: 'Build', blurb: 'Check whether your CPU or GPU limits your FPS, measured on your own PC.', live: true },
  { title: 'RAID calculator', href: '/tools/raid-calculator/', hub: 'tools', intent: 'tool', tag: 'Homelab', blurb: 'Usable capacity and fault tolerance for RAID and ZFS layouts.', live: true },
  { title: 'LLM VRAM calculator', href: '/tools/llm-vram-calculator/', hub: 'tools', intent: 'tool', tag: 'Local AI', blurb: 'How much GPU memory a local model needs, and what fits it.', live: true },
  { title: 'Can my PC run it', href: '/tools/can-my-pc-run-it/', hub: 'tools', intent: 'tool', tag: 'Build', blurb: "Check your PC against a game's minimum and recommended specs.", live: true },
  { title: 'PPI calculator', href: '/tools/ppi-calculator/', hub: 'tools', intent: 'tool', tag: 'Monitor', blurb: 'Pixel density for any screen size and resolution.', live: true },
  { title: 'Electricity cost calculator', href: '/tools/power-cost-calculator/', hub: 'tools', intent: 'tool', tag: 'Homelab', blurb: 'Yearly electricity cost for a PC, mini PC or home server.', live: true },
  { title: 'Roblox to Valorant sensitivity', href: '/tools/sens-converter/roblox-to-valorant/', hub: 'tools', intent: 'tool', tag: 'Gaming', blurb: 'Match Roblox aim in Valorant, CS2, Apex, Overwatch 2 or Fortnite by cm/360.', live: true },
  { title: 'Aimlabs sensitivity guide', href: '/tools/sens-converter/aimlabs/', hub: 'tools', intent: 'learn', tag: 'Gaming', blurb: 'Set Aimlabs to the same sensitivity as the game you play.', live: true },
  // Data
  { title: 'PSU tier list', href: '/data/psu-tier-list/', hub: 'data', intent: 'data', tag: 'Data', blurb: 'Power supplies ranked by lab-measured hold-up time and ripple, with every report linked.', live: true },
  { title: 'Game sensitivity values', href: '/data/game-sens-values/', hub: 'data', intent: 'data', tag: 'Data', blurb: 'The yaw value behind every game in the sensitivity converter.', live: true },
  { title: 'GPU AI specs', href: '/data/gpu-ai-specs/', hub: 'data', intent: 'data', tag: 'Data', blurb: 'VRAM and memory bandwidth for GPUs used to run AI locally.', live: true },
  { title: 'Mini PC database', href: '/data/mini-pc-database/', hub: 'data', intent: 'data', tag: 'Data', blurb: 'Specs, ports and idle power for popular mini PCs.', live: true },
  { title: 'LLM model sizes', href: '/data/llm-model-sizes/', hub: 'data', intent: 'data', tag: 'Data', blurb: 'Parameter counts and context lengths for open models.', live: true },
  // Mini PC & Homelab
  { title: 'Jellyfin vs Plex', href: '/mini-pc/jellyfin-vs-plex/', hub: 'mini-pc', intent: 'compare', tag: 'Mini PC', blurb: 'Which media server should you run?', live: true },
  { title: 'N100 vs N150', href: '/mini-pc/n100-vs-n150/', hub: 'mini-pc', intent: 'compare', tag: 'Mini PC', blurb: 'Is the newer low-power chip worth it?', live: true },
  { title: 'Proxmox vs Unraid', href: '/mini-pc/proxmox-vs-unraid/', hub: 'mini-pc', intent: 'compare', tag: 'Homelab', blurb: 'Which to run on a first home server.', live: true },
  { title: 'Homelab ideas', href: '/mini-pc/homelab-ideas/', hub: 'mini-pc', intent: 'learn', tag: 'Homelab', blurb: 'What to run on your first home server.', live: true },
  { title: 'Proxmox hardware requirements', href: '/mini-pc/proxmox-hardware-requirements/', hub: 'mini-pc', intent: 'learn', tag: 'Homelab', blurb: 'What Proxmox needs to run well.', live: true },
  { title: 'TrueNAS hardware guide', href: '/mini-pc/truenas-hardware/', hub: 'mini-pc', intent: 'learn', tag: 'Homelab', blurb: 'Hardware choices for a TrueNAS box.', live: true },
  { title: 'Best mini PC for a home server', href: '/mini-pc/best-mini-pc-home-server/', hub: 'mini-pc', intent: 'buy', tag: 'Mini PC', blurb: 'Our picks for a quiet, low-power server.', live: true },
  { title: 'N150 mini PC guide', href: '/mini-pc/n150-mini-pc/', hub: 'mini-pc', intent: 'buy', tag: 'Mini PC', blurb: 'The best N150 mini PCs and what they suit.', live: true },
  { title: 'Cheap thin clients for a homelab', href: '/mini-pc/thin-client-homelab/', hub: 'mini-pc', intent: 'buy', tag: 'Homelab', blurb: 'Five used thin clients compared by CPU, memory, drive slots, network and idle power.', live: true },
  { title: 'Mini PC for Plex', href: '/mini-pc/mini-pc-for-plex/', hub: 'mini-pc', intent: 'buy', tag: 'Mini PC', blurb: 'Mini PCs that transcode well for Plex.', live: true },
  { title: 'Mini PC for a Jellyfin server', href: '/mini-pc/mini-pc-for-jellyfin/', hub: 'mini-pc', intent: 'buy', tag: 'Mini PC', blurb: 'Mini PCs that suit a Jellyfin server.', live: true },
  { title: 'Best mini PC for Home Assistant', href: '/mini-pc/mini-pc-for-home-assistant/', hub: 'mini-pc', intent: 'buy', tag: 'Mini PC', blurb: 'Small, efficient picks for Home Assistant.', live: true },
  { title: 'Mini PC for emulation', href: '/mini-pc/mini-pc-for-emulation/', hub: 'mini-pc', intent: 'buy', tag: 'Mini PC', blurb: 'Mini PCs that run emulators smoothly.', live: true },
  { title: 'Minisforum MS-01 for a homelab', href: '/mini-pc/minisforum-ms-01/', hub: 'mini-pc', intent: 'learn', tag: 'Mini PC', blurb: 'Specs, measured power and who the 10GbE mini PC suits.', live: true },
  // Local AI
  { title: 'Ollama vs LM Studio', href: '/local-ai/ollama-vs-lm-studio/', hub: 'local-ai', intent: 'compare', tag: 'Local AI', blurb: 'Which local AI app should you use?', live: true },
  { title: 'Install a local LLM on Windows', href: '/local-ai/install-local-llm-windows/', hub: 'local-ai', intent: 'learn', tag: 'Local AI', blurb: 'Run a language model on your own PC.', live: true },
  { title: 'How much VRAM do I need?', href: '/local-ai/how-much-vram/', hub: 'local-ai', intent: 'learn', tag: 'Local AI', blurb: 'GPU memory for local AI models, explained.', live: true },
  { title: 'Best local LLMs', href: '/local-ai/best-local-llm/', hub: 'local-ai', intent: 'learn', tag: 'Local AI', blurb: 'Open models worth running at home.', live: true },
  { title: 'Best local LLM for coding', href: '/local-ai/best-local-llm-coding/', hub: 'local-ai', intent: 'learn', tag: 'Local AI', blurb: 'Coding models you can run yourself.', live: true },
  { title: 'Best open-source LLMs to run locally', href: '/local-ai/best-open-source-llms/', hub: 'local-ai', intent: 'learn', tag: 'Local AI', blurb: 'The open models people actually run.', live: true },
  { title: 'Ryzen AI Max+ 395 for local AI', href: '/local-ai/ryzen-ai-max-395/', hub: 'local-ai', intent: 'learn', tag: 'Local AI', blurb: 'What the big-memory APU can run.', live: true },
  { title: 'Best GPU for AI', href: '/local-ai/best-gpu-for-ai/', hub: 'local-ai', intent: 'buy', tag: 'Local AI', blurb: 'GPUs for running models at home.', live: true },
  { title: 'Best budget GPU for AI', href: '/local-ai/best-budget-gpu-for-ai/', hub: 'local-ai', intent: 'buy', tag: 'Local AI', blurb: 'Cheaper GPUs that still fit useful models.', live: true },
];

export const byHub = (hub: Hub) => CATALOG.filter((i) => i.hub === hub);
export const live = (items: CatalogItem[]) => items.filter((i) => i.live);
export const find = (href: string) => CATALOG.find((i) => i.href === href);
/** Returns nav links for the given hrefs that are live, so pages never link to unbuilt pages. */
export const liveLinks = (hrefs: string[]) =>
  hrefs.map(find).filter((i): i is CatalogItem => !!i && i.live).map((i) => ({ label: i.title, href: i.href }));

/** Hub index pages that are built. Add a hub here when its page ships. */
export const HUBS_LIVE: Hub[] = ['tools', 'mini-pc', 'local-ai', 'data'];
