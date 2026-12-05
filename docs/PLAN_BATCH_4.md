# Batch 4: pages 56–80 (remapped)

**Rule (Anjam, 2026-12-04):** every lead keyword and every cluster keyword has Semrush KD 20 or below.
**Data:** Semrush, US database, checked 2026-12-04 (R-039). Organic Rankings for 10 competitors (top 100 keywords by traffic each), plus Keyword Magic for mouse test, monitor test, headphone test, thin client, ollama, proxmox, homelab, mini pc, dgx spark and local llm. Searches are US monthly volume.
**Replaces:** the first Batch 4 list from R-038, which allowed KD up to 35.

## Competitors analysed

Semrush's own competitor list for pconix.com is built from the old WordPress site's leftover rankings (Amazon, eBay, YouTube), so it was not used. These 10 sites rank in the top 10 for PConix target keywords instead:

| Competitor | Hub it competes in | Organic keywords (US) | What it wins with KD ≤ 20 |
| --- | --- | --- | --- |
| testufo.com | PC tools | 3.3K | ghosting test, refresh rate / hz test, HDR test, frame skipping test |
| webcammictest.com | PC tools | 8.1K | headphone test, touch screen test, mic test |
| mouse-sensitivity.com | PC tools | 8.3K | DPI analyzer, game-to-game sens pages, eDPI calculator |
| pc-builds.com | PC tools | 12.1K | FPS calculator, bottleneck test |
| hardware-corner.net | Local AI + business PCs | 2.1K | OptiPlex / ProDesk / ThinkCentre spec and compare pages |
| apxml.com | Local AI | 23K | model memory requirement pages, VRAM calculator |
| computingforgeeks.com | Local AI + homelab | 9.6K | GPU-vs-GPU for local AI, Linux comparisons |
| virtualizationhowto.com | Homelab | 4.6K | Proxmox how-tos, thin clients for homelabs, mini PC reviews, pfSense vs OPNsense |
| starryhope.com | Mini PC | 2.5K | mini PC model pages, 2-bay NAS |
| smarthomescene.com | Home Assistant | 1.4K | mostly smart-home sensors (off our niche); "home assistant mini pc" |

(minipclab.com was checked first but ranks for only 11 keywords, so smarthomescene.com replaced it.)

## The 25 pages

Searches = the lead keyword plus every cluster keyword listed (all KD ≤ 20).

### Priority A: build first

| # | Page | URL | Lead keyword (searches / KD) | Cluster keywords (searches / KD) | Cluster total | Type | Seen on |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 56 | Mouse DPI test | /tools/mouse-dpi-test/ | how to check mouse dpi 2,400 / 13 | dpi tester 2,400/20 · how to know mouse dpi 1,000/14 · mouse dpi test 1,000/18 · how to test mouse dpi 720/7 · mouse dpi tester 590/16 · dpi mouse test 480/17 · dpi analizer 390/12 · dpi tester mouse 320/16 | 9,300 | Tool | mouse-sensitivity.com |
| 57 | Headphone test (left/right, delay) | /tools/headphone-test/ | headphone test 4,400 / 20 | headphone test left and right 720/7 · left right headphone test 720/19 · right and left headphone test 590/18 · headphone left right test 320/18 · headphone delay test 320/14 · test left and right headphones 260/16 · headphones left and right test 210/19 · headphones tester 210/19 · audio test headphones 170/17 · online headphone test 170/20 · test headphone 170/20 | 8,260 | Tool | webcammictest.com |
| 58 | Monitor ghosting test | /tools/ghosting-test/ | ghosting test 1,600 / 10 | ghosting on lcd 3,600/15 · black smearing test 880/16 · tv ghosting test 720/8 · ghosting testi 480/8 · monitor ghosting test 320/10 | 7,600 | Tool | testufo.com |
| 59 | Cheap thin clients and used mini PCs for a homelab | /mini-pc/thin-client-homelab/ | cheap thin clients for homelabs 5,400 / 20 | optiplex 3000 thin client 480/12 · dell optiplex 3000 thin clients 390/19 · zero client vs thin client 210/11 · linux thin client 170/7 · hp t740 thin client 140/4 · ht630 thin client 140/2 | 6,930 | Buying guide | virtualizationhowto.com, hardware-corner.net |
| 60 | Mouse button test | /tools/mouse-button-test/ | mouse button test 1,600 / 19 | mouse clicking test 1,300/5 · test mouse clicks 480/3 · test mouse click 390/19 | 3,770 | Tool | Keyword Magic |
| 61 | llama.cpp vs Ollama | /local-ai/llama-cpp-vs-ollama/ | is llama.cpp faster than ollama 3,600 / 20 | – | 3,600 | Comparison | Keyword Magic |
| 62 | HexOS explained (TrueNAS-based NAS OS) | /mini-pc/hexos/ | hexos 3,600 / 7 | – | 3,600 | Guide | virtualizationhowto.com |
| 63 | Proxmox Backup Server: hardware and setup | /mini-pc/proxmox-backup-server/ | proxmox backup server 2,900 / 20 | – | 2,900 | Guide | Keyword Magic |
| 64 | Minisforum MS-A1: specs and homelab fit | /mini-pc/minisforum-ms-a1/ | minisforum ms-a1 1,900 / 17 | ms-a1 590/17 | 2,490 | Spec overview | virtualizationhowto.com |
| 65 | Mouse scroll wheel test | /tools/mouse-scroll-test/ | mouse wheel test 720 / 15 | mouse wheel tester 720/20 · mouse scrolling test 590/20 · test mouse wheel 390/20 | 2,420 | Tool | Keyword Magic |

### Priority B

| # | Page | URL | Lead keyword (searches / KD) | Cluster keywords (searches / KD) | Cluster total | Type | Seen on |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 66 | Proxmox GPU passthrough | /mini-pc/proxmox-gpu-passthrough/ | proxmox gpu passthrough 480 / 9 | proxmox share intel gpu between two vms 1,900/20 | 2,380 | Guide | Keyword Magic |
| 67 | Touch screen test | /tools/touch-screen-test/ | touch screen test 1,900 / 18 | – | 1,900 | Tool | webcammictest.com |
| 68 | Best Ollama models (with full list) | /local-ai/best-ollama-models/ | best ollama models 720 / 18 | ollama models list 1,000/9 | 1,720 | Guide | Keyword Magic |
| 69 | Proxmox default port, login and network fixes | /mini-pc/proxmox-port-login/ | proxmox default port 1,000 / 15 | proxmox default username 390/18 · proxmox not showing up on network 320/9 | 1,710 | Guide | Keyword Magic |
| 70 | pfSense vs OPNsense | /mini-pc/pfsense-vs-opnsense/ | pfsense vs opnsense 1,600 / 18 | – | 1,600 | Comparison | virtualizationhowto.com |
| 71 | Backlight bleed test | /tools/backlight-bleed-test/ | test bleeding monitor 590 / 4 | bleeding monitor test 480/19 · monitor bleed test 260/20 · bleeding test monitor 260/12 | 1,590 | Tool | Keyword Magic |
| 72 | Proxmox update and free repository | /mini-pc/proxmox-update/ | proxmox free repository 480 / 11 | proxmox update 480/19 · proxmox post install scripts 390/19 | 1,350 | Guide | virtualizationhowto.com |
| 73 | Best 2-bay NAS | /mini-pc/best-2-bay-nas/ | 2 bay nas 1,300 / 19 | – | 1,300 | Buying guide | starryhope.com |
| 74 | HDR test | /tools/hdr-test/ | hdr test 1,300 / 17 | – | 1,300 | Tool | testufo.com |
| 75 | Frame skipping test | /tools/frame-skipping-test/ | frame skipping 720 / 13 | frameskip test 480/10 | 1,200 | Tool | testufo.com |

### Priority C

| # | Page | URL | Lead keyword (searches / KD) | Cluster keywords (searches / KD) | Cluster total | Type | Seen on |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 76 | Proxmox vs Docker | /mini-pc/proxmox-vs-docker/ | proxmox vs docker 590 / 12 | proxmox container 320/16 · lxc proxmox 170/19 | 1,080 | Comparison | Keyword Magic, virtualizationhowto.com |
| 77 | OCuLink eGPU on a mini PC | /mini-pc/oculink-egpu/ | oculink egpu 1,000 / 18 | – | 1,000 | Guide | virtualizationhowto.com |
| 78 | Proxmox alternatives | /mini-pc/proxmox-alternatives/ | proxmox alternatives 480 / 10 | xcp-ng vs proxmox 390/15 · best hypervisor 110/17 | 980 | Comparison | Keyword Magic |
| 79 | Screen resolution checker | /tools/screen-resolution/ | how to check resolution 880 / 16 | – | 880 | Tool | testufo.com |
| 80 | RTX 5060 Ti vs 5070 Ti for local AI | /local-ai/rtx-5060-ti-vs-5070-ti/ | 5060ti vs 5070ti 480 / 14 | 5070ti vs 5060ti 170/12 · 5070 ti vs 5060 ti 170/12 | 820 | Comparison | computingforgeeks.com |

**Totals:** 25 pages, about 71,700 US searches a month across the keywords listed, all at KD 20 or below.

## Quick wins on existing pages (KD ≤ 20)

These need no new URL. Add the terms to the title, H1/H2s, intro and FAQ.

| Existing page | Keywords to add (searches / KD) | Searches |
| --- | --- | --- |
| /tools/fps-calculator/ | fps calculator 12,100/20 · fps calculator pc 1,000/15 · fps calc 1,000/16 · fps estimator 260/6 · gaming fps calculator 260/19 | 14,620 |
| /tools/refresh-rate-test/ | refresh rate test 2,400/18 · hz test 2,400/19 · check refresh rate 1,300/16 · how to find refresh rate of monitor 1,300/16 · monitor refresh rate test 590/3 · monitor hertz test 390/18 | 8,380 |
| /tools/sens-converter/ | sense converter 4,400/16 · sens converter cs2 260/19 | 4,660 |
| /tools/edpi-calculator/ | edpi calculator 2,900/18 | 2,900 |
| /tools/sens-converter/cs2-to-valorant/ | cs2 to valorant sens 1,300/10 · cs2 sens to valorant 480/9 · cs to valorant sens 480/13 · cs2 to val sens converter 320/17 · cs2 to val sens 260/15 | 2,840 |
| /tools/bottleneck-calculator/ | cpu is bottlenecking 1,300/20 · bottleneck test 590/18 · graphics card bottleneck 260/19 | 2,150 |
| /tools/sens-converter/fortnite-to-valorant/ | fortnite to valorant sens converter 880/8 · fortnite to valorant sens 880/6 · fortnite sens to valorant 590/11 · fortnite to val sens 390/12 | 2,740 |
| /tools/double-click-test/ | mouse test double click 590/16 | 590 |
| /mini-pc/best-mini-pc-home-server/ | mini pc for home server 260/13 · mini pc for homelab 140/19 · mini pcs for homelab 140/20 · low power mini pc for home server 110/16 | 650 |
| /tools/dead-pixel-test/ | monitor dead pixel test 210/8 | 210 |
| /mini-pc/mini-pc-for-home-assistant/ | home assistant mini pc 110/11 | 110 |

## Extra sensitivity pairs (cheap, programmatic)

Built from the sens converter's existing data, or after a cited yaw value is added:

| Pair | Keywords (searches / KD) | Data |
| --- | --- | --- |
| Overwatch 2 to Apex | overwatch to apex sens 590/15 | Ready: both yaw values are in games.json |
| Fortnite to Apex | fortnite to apex sens 480/12 | Ready |
| Marvel Rivals to Overwatch 2 | marvel rivals sens to overwatch 720/8 · marvel rivals to overwatch sens 480/7 | Needs a cited Marvel Rivals yaw value |
| Arc Raiders | arc raiders sens converter 390/10 · arc raiders sensitivity converter 320/6 · arc raiders mouse sensitivity converter 110/12 | Needs a cited yaw value |
| Rainbow Six Siege to CS2 | r6 to cs2 sens 320/15 · r6 sens to cs2 260/15 | Needs a cited yaw value |

## Backlog (KD ≤ 20, smaller)

| Page idea | Keywords (searches / KD) |
| --- | --- |
| Mouse accuracy test (tool) | mouse accuracy test 480/15 · testing mouse accuracy 320/20 |
| Proxmox: remove a node from a cluster | proxmox remove node from cluster 480/17 · proxmox remove node in cluster 320/19 |
| What is homelabbing | is homelabbing a skill 320/18 · what is homelabbing 260/3 · benefits of a homelab 170/9 |
| GPT-OSS 120B memory requirements | gpt oss 120b memory requirements 720/20 |
| Fanless mini PC | fanless mini pc 720/12 |
| Proxmox LVM vs LVM-thin | proxmox use lvm-thin as storage 390/17 · proxmox lvm vs lvm-thin 320/8 |
| RTX 3090 vs 5090 for local AI | 3090 vs 5090 390/13 |
| Mouse polling rate (Hz) tester | mouse hz tester 390/12 (main term "mouse polling rate test" is KD 34) |
| Intel N97 mini PC | n97 mini pc 210/8 |
| Business mini PC spec pages (OptiPlex, ProDesk, ThinkCentre) | many 100–400-search spec terms at KD 11–20, as on hardware-corner.net; a programmatic data page later |

## Dropped from the first Batch 4 (KD above 20)

proxmox helper scripts (30) · mouse polling rate test (34) · mouse click test (37) · dgx spark price (30) and specs (32) · n100 mini pc (28) · local llm (44) · local llm hardware (34) · ollama alternatives (21) · proxmox cluster (23) · ryzen ai max 395 vs dgx spark (23) · dgx spark vs mac studio (27) · home assistant proxmox (22) · linux mini pc (21) · monitor color test (41). These can return once the site has some authority.

## Build notes
- Tools run in the browser and claim only what a browser can measure. The DPI test uses a known physical distance; the HDR test reads the `dynamic-range` media query and says so when the screen or browser cannot show HDR; the headphone test plays generated tones (no copyrighted music).
- The thin-client and MS-A1 pages need the makers' spec sheets; prices only with a dated source.
- Proxmox pages cite the official Proxmox documentation; no copied script code.
- llama.cpp vs Ollama cites published benchmarks with their test setup; no invented speed numbers.
