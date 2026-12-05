# BYTE PHANTOM — Changelog

## v1.26.0 — SECURITY POSTURE AUDIT
- Replaced the fictional ENCRYPTION BREAKER training card in the same final catalogue position with a live SECURITY POSTURE AUDIT; the 12-card catalogue and navigation remain unchanged.
- Windows reads Microsoft Defender availability, antivirus/antispyware and real-time protection flags, signature age, Secure Boot state when supported, BitLocker volume protection/encryption state, UAC configuration and the latest installed hotfix metadata.
- Android reads the OS security patch level, secure-screen-lock signal, storage-encryption status, target SDK and BYTE PHANTOM app debug/version metadata.
- Android does not claim to verify Play Protect, bootloader lock state or the security of other applications; these signals are not exposed to this ordinary app.
- Unavailable values remain explicitly unknown. No security setting, service, policy, encryption state or privilege is changed; no network request or new Android permission is introduced.
- The operation catalogue now contains ten live tools and two remaining fictional simulations.
- Updated release metadata and both platform build pipelines to v1.26.0.

## v1.25.0 — DEVICE INVENTORY
- Replaced the fictional DEVICE INFILTRATION scenario with DEVICE INVENTORY in the same catalogue position; the 12-card count, navigation labels, grouping and page layout remain unchanged.
- Windows reads local computer manufacturer/model, operating-system name/version/build/architecture, processor model and core/thread counts, physical memory totals/availability, and fixed-disk total/free capacity using read-only CIM queries.
- Android reads manufacturer/model/device name, Android release/API level, supported ABI, available processor-core count, ActivityManager memory, display resolution/density and the app-data volume capacity/free space.
- Android reports only what the standard public app APIs expose; exact CPU model strings, global storage-volume inventory and some hardware properties may be unavailable.
- No root, device-admin privilege, serial-number collection, new Android permission, remote device scan, network request or system-setting change is used.
- Added the DEVICE INVENTORY native bridge to Windows Electron and Android Capacitor, plus a copyable JSON report.
- Updated package, runtime and UI version metadata to v1.25.0. The catalogue now has nine live tools and three clearly labelled simulations.

## v1.24.0 — COMBINED VISUAL ENGINE + POWER & BATTERY INTELLIGENCE
- Applied the combined logo-driven background study to the real application without replacing the existing intro or any production page content.
- Preserved the current boot intro, logo, boot log, progress bar and skip action.
- Preserved all six navigation labels, their order, WORKSPACE/SYSTEM grouping, and original sidebar placement.
- Added a dedicated logo-derived Canvas layer with 10 visual states: identity trace, left/right glance, left/right profile, ASCII reconstruction, signal corruption, ghost echo array, dither collapse and phantom core.
- Retained the existing Matrix Rain as an independent always-on layer. Added 1-bit Bayer dithering, ASCII glyph conversion, sliced parallax/glitch, code-burst transitions and automatic background rotation every 8.5 seconds.
- Navigation changes now trigger a short code/glitch transition and a page-specific background state. A compact HUD offers manual next-scene and logo-animation pause controls.
- Replaced the fictional IP TRACE card with POWER & BATTERY INTELLIGENCE, a real cross-platform read-only module.
- Windows reads Win32_Battery charge/status/runtime, optional root/WMI designed/full-charge capacity for a capacity-ratio health estimate, active power scheme and OS uptime.
- Android reads ACTION_BATTERY_CHANGED, BatteryManager and PowerManager: battery percentage, state, health, plug source, temperature/voltage when exposed, optional current/charge counters and power-save mode.
- No battery calibration/control or power-plan changes are made. No new Android permission or network request is introduced. Missing battery-health values remain unavailable rather than guessed.
- The catalogue remains at 12 cards: eight live tools and four clearly labelled simulations.


## v1.23.0 — CAMERA PRIVACY AUDIT
- Replaced the fictional CAMERA ACCESS card with a real, read-only camera privacy audit and a direct system-settings shortcut.
- Windows reads the current user's webcam consent values, desktop-app consent, recorded packaged/desktop-app permission entries and LastUsedTimeStart/Stop timestamps, plus the LetAppsAccessCamera device policy and configured per-app allow/deny lists when present.
- The report shows a matching BYTE PHANTOM executable entry when one exists. Missing registry entries are labelled NOT_RECORDED, not guessed as allow or deny.
- Windows can open `ms-settings:privacy-webcam` after the user presses the settings button.
- Android checks only BYTE PHANTOM's own manifest CAMERA permission declaration, current runtime grant and AppOps camera mode via `checkOpNoThrow`. It does not inspect other applications or device-wide camera history.
- Android opens system Privacy settings, falling back to BYTE PHANTOM's app details if the privacy page is unavailable.
- No CAMERA permission is added or requested; no camera hardware is enumerated or opened, no image or video is captured, and no system setting is changed.
- Registry consent and timestamps are policy/history signals, not proof that a camera is active at the present moment.
- The operation catalogue remains at 12 cards: seven live local tools and five clearly labelled simulations.


## v1.22.0 — FIREWALL INTELLIGENCE
- Replaced the fictional FIREWALL BREACH card with a real, read-only Windows Defender Firewall inspector.
- Windows queries the effective `ActiveStore` using PowerShell `Get-NetFirewallProfile` and `Get-NetFirewallRule`; it reports the MpsSvc service state, Domain/Private/Public profile states, default inbound/outbound actions, rule merge/notification/logging settings, enabled/disabled rule counts and inbound/outbound Allow/Block counts.
- Up to 120 enabled rule summaries are returned, including direction, action, profile and policy source. The UI displays a sample of up to 35 rules; the copyable JSON report includes the available snapshot.
- The module does not change firewall profiles, services or rules, does not request UAC elevation, and does not perform network probes.
- Android reports `NOT EXPOSED`: ordinary Android apps are not given a public system-wide firewall profile/rule inventory. VPN, Private DNS, captive-portal or connectivity signals are not treated as proof that a firewall is enabled or disabled.
- Fixed malformed duplicate HTML opening markup in the FILE INTEGRITY expected-hash field.
- The operation catalogue remains at 12 cards: six live local tools and six clearly labelled simulations.


## v1.21.0 — CREDENTIAL LAB
- Replaced the fictional PASSWORD CRACKER scenario with a live local password generator.
- Uses the platform Web Crypto `getRandomValues` CSPRNG and rejection sampling to avoid modulo bias when selecting characters.
- Length is configurable from 12 to 64 characters. Lowercase, uppercase, numeric and symbol groups can be selected independently; at least one character from each selected group is guaranteed.
- The generated secret appears only in the current operation panel. It is not written to activity history, local storage, exported reports or remote services. The secret is copied only after the user presses COPY PASSWORD.
- The report contains generator settings and a theoretical character-pool entropy estimate, but never includes the generated password. The modal clears the displayed secret when closed.
- The generator makes no network requests and does not test passwords against accounts or services.
- The operation catalogue remains at 12 cards: five live local tools and seven clearly labelled simulations.


## v1.20.0 — FILE INTEGRITY + PROCESS INTELLIGENCE
- Replaced the fictional DATA EXTRACTION card with FILE INTEGRITY. Windows opens the system file picker; Android uses the Storage Access Framework. The selected file is streamed through SHA-256, with file name, byte count, MIME type and an optional expected-hash comparison.
- A reference SHA-256 digest is optional and must be 64 hexadecimal characters. Results report MATCH, MISMATCH or NOT REQUESTED. Windows compares file size and modification time before and after the read to flag a possible concurrent change.
- Replaced the fictional DIGITAL FORENSICS card with PROCESS INTELLIGENCE. Windows reads a local Get-Process snapshot and displays up to 80 processes sorted by working-set memory, including PID, memory, CPU time and executable path when accessible.
- Android reports only the BYTE PHANTOM app's own PID/UID, PSS and runtime heap plus device memory. It does not enumerate other applications' processes.
- Both tools are read-only and local. No file contents are uploaded, no files are modified, no processes are controlled and no elevation is requested.
- Android uses a user-selected document URI and does not request broad storage permissions. A document provider may be cloud-backed and can fetch the selected file on the user's behalf; the module reports this limitation.
- The 12-card operation catalogue remains unchanged: four live native modules and eight clearly labelled simulations.


## v1.19.1 — WINDOWS STARTUP HOTFIX
- Fixed two malformed JavaScript string literals in the Windows Electron main process. The PowerShell script builders now join lines using escaped CRLF sequences (`"\\r\\n"`) rather than a raw line break inside a quoted JavaScript string.
- This fixes the startup-time `SyntaxError: Invalid or unexpected token` shown before the main UI opens.
- Confirmed `electron/main.cjs` parses successfully after the fix. The Windows build workflow checks this entrypoint with `node --check` before packaging.


## v1.19.0 — CAPTIVE PORTAL & HTTPS RESPONSE INTEGRITY
- Each connectivity endpoint now has a specific expected response: Microsoft NCSI must include `Microsoft Connect Test`; Google and Cloudflare connectivity probes must return an empty 200/204; Apple's captive-portal page must include `Success`.
- HTTPS redirects are not followed. Each result records status, expected status, response byte count, body validation, redirect state, redirect host, and response-integrity outcome.
- A redirect to a different host, HTTP 511, or repeated unexpected response signatures can indicate a captive portal / interception. A single response mismatch is only a warning, not conclusive proof.
- Android additionally reads ConnectivityManager's captive-portal, validated-network, and internet-capability indicators when those flags are available.
- NETWORK RADAR shows per-provider validation and OUTAGE WATCH stores portal status, redirect counts and unexpected-response counts in local JSON/CSV history.
- HTTP response body samples are bounded and are not retained in history or exported. No new Android permissions, DNS changes, VPN, port scan, credential testing, or background service were added.
- Both platforms retain user-initiated diagnostics and the existing 30-day local OUTAGE WATCH retention.


## v1.18.0 — NETWORK SHUTDOWN INTELLIGENCE
- Expanded cross-platform connectivity diagnosis from one system DNS lookup to three independent names: `example.com`, `iana.org`, and `cloudflare.com`.
- Expanded HTTPS/TLS reachability checks from two to four independent test providers: Microsoft, Google, Cloudflare, and Apple. Android runs the DNS and HTTPS probes concurrently with bounded waits.
- Added per-target results and aggregate success counts so a reachable service is not mistaken for unrestricted internet access.
- Classifies a missing default route, likely DNS-path failure (only when all DNS checks fail and the gateway answered ICMP), DNS-success/HTTPS-failure, partial connectivity, full test-target reachability, and indeterminate evidence.
- A mixed result is labelled PARTIAL CONNECTIVITY. A single failed provider does not open an OUTAGE WATCH incident when another HTTPS provider remains reachable.
- OUTAGE WATCH samples and CSV/JSON exports now preserve successful DNS and HTTPS target counts.
- Gateway ICMP silence remains inconclusive because routers and firewalls may filter ping. No DNS setting changes, VPN, port scanning, credential tests, or background service were added.
- Both platforms keep the checks user-initiated or tied to an explicitly started OUTAGE WATCH session.


## v1.17.0 — OUTAGE WATCH CONFIRMATION + NETWORK QUALITY TREND
- Added two-consecutive-sample confirmation before opening an outage incident; a single failed check is labelled pending and does not create an incident.
- Added two-consecutive-success confirmation before resolving an open incident. A renewed failure or inconclusive probe resets the pending recovery streak.
- Consecutive confirmation is cadence-aware: a saved sample older than 2.5 times the selected interval cannot confirm a new incident or complete an old recovery streak after the monitor was paused.
- Incident start time is anchored to the first qualifying failed sample; the UI also records when the incident was confirmed.
- Captures successful DNS lookup latency, successful HTTPS endpoint median latency, and gateway ICMP reply latency when those measurements are available.
- Adds rolling medians and a recent DNS/HTTPS latency bar trend using up to the latest 12 successful measurements.
- Adds the confirmation state and latency fields to local samples and CSV exports; JSON exports preserve the full incident structure.
- Retains existing 30-day local history, caps, selected probe intervals, and NETWORK RADAR lifecycle stop behavior.
- No new Android permissions, background service, DNS configuration changes, VPN, port scan, or external host discovery.
- Updated Windows and Android build metadata to v1.17.0.



## v1.16.0 — OUTAGE WATCH / CONNECTIVITY INCIDENT HISTORY
- Added OUTAGE WATCH to NETWORK RADAR on Windows and Android using each platform's existing native connectivity-diagnostics bridge.
- Added selectable 30-second, 1-minute (default), and 5-minute intervals. A check runs immediately on start; later checks are scheduled after each probe completes to prevent overlapping requests.
- Records active route, gateway ICMP status, system DNS result, HTTPS reachability, sample time, and diagnostic duration without storing LAN device inventory in this feature's history.
- Classifies successful reachability to either fixed HTTPS endpoint, a missing default route, likely DNS failure when the gateway responds, HTTPS endpoint unreachability after DNS success, and indeterminate results.
- Gateway ICMP silence alone is explicitly inconclusive and cannot create a confirmed offline diagnosis.
- Adds local issue-start / recovery events, 30-day retention, a 240-sample cap, an 80-event cap, and JSON/CSV clipboard export.
- Monitoring stops when NETWORK RADAR closes; it is not advertised as a background Android or Windows service.
- No additional permissions, DNS changes, VPN, LAN port scanning, credential checks, or external host discovery were added.
- Updated both Windows and Android package metadata to v1.16.0.



## v1.15.0 — ASSISTED DNS FAILOVER + SAFE RESTORE
- Added a DNS FAILOVER CONTROL panel populated only by resolvers that passed the v1.14 repeat-stability rule for both `example.com` and `iana.org`.
- Windows can apply a selected IPv4 resolver to the active default-route adapter only after in-app confirmation and a native UAC Administrator prompt.
- Before changing DNS, BYTE PHANTOM saves the adapter's original DNS mode and effective DNS server list in the local Electron user-data directory.
- Original automatic/DHCP versus static DNS mode is detected from the adapter's TCP/IP interface registry configuration; it is not inferred from whether the IP address itself uses DHCP.
- The selected DNS address is read back from Windows after apply and must match before the operation is reported as successful.
- Added RESTORE ORIGINAL DNS. It restores automatic DNS or the original static server list and verifies the result before deleting the backup.
- If current DNS no longer matches the last BYTE PHANTOM-applied resolver, restore stops and requests a second explicit confirmation before overwriting the changed DNS values.
- Android shows the active network DNS and opens Android wireless/network settings for manual changes. No privileged system setting edit, root access, or VPN tunnel is used.
- DNS discovery itself remains read-only. Windows changes affect only the selected active IPv4 default-route adapter; other adapters are not modified.
- Updated both platform builds to v1.15.0.


## v1.14.1 — ANDROID DNS STABILITY BUILD HOTFIX
- Restored the Android DNS A-record signature and IPv4 answer-scope classification helper methods used by the repeat-sampling engine.
- No resolver sampling, latency, jitter, stability threshold, peer-comparison or recommendation rules were changed.
- Rebuilt both platform packages as v1.14.1.


## v1.14.0 — DNS REPEAT-STABILITY & LATENCY ANALYTICS
- Each configured IPv4 DNS resolver and fixed public reference now receives three direct UDP/53 A-query samples for `example.com` and three for `iana.org`.
- Per-name answers are considered repeat-stable only when at least two successful samples return the same normalized A-record set.
- Reports per-name sample success, answer consistency, median response latency, latency range, and median absolute deviation (MAD) jitter.
- Cross-resolver peer comparisons now use only repeat-stable answers; a resolver whose repeated answers vary is marked `INCONCLUSIVE` rather than being treated as DNS poisoning.
- Resolver ranking prefers the number of repeat-stable names, then successful sample count, then median latency. A manual recommendation is shown only when both query names are repeat-stable.
- Local DNS history now stores query success rate, stable resolver count, best resolver median latency and jitter; the last eight tests appear as a response-rate bar trend.
- Windows Electron and Android native Java use the same sampling and scoring rules.
- DNS tests remain user-initiated, IPv4-only, limited to configured DNS servers and three public references; no LAN-wide port scan or system DNS setting changes are made.
- Updated both platform builds to v1.14.0.


## v1.13.1 — ANDROID DNS BUILD HOTFIX
- Replaced a checked-exception JSON array constructor in the Android DNS report with Capacitor `JSArray` population.
- No DNS query, comparison, recommendation, history, or network-scope behavior changed.
- Rebuilt both platform packages under the corrected v1.13.1 version.


## v1.13.0 — DNS INTEGRITY REVIEW + LOCAL PERFORMANCE HISTORY
- Extended direct resolver tests from one hostname to two public names: `example.com` and `iana.org`, queried once each over UDP/53.
- Compares normalized A-record sets between configured DNS resolvers and the Cloudflare, Google Public DNS, and Quad9 references.
- Marks a resolver when its answer differs from a clear peer majority; reports mixed answers without a majority as inconclusive.
- Flags private, loopback, link-local, carrier-grade NAT, documentation, benchmark, multicast, and reserved IPv4 answers for review.
- Uses cautious verdict language: CDN/GeoDNS, split-horizon DNS, content filtering, regional policy, and changing records can produce legitimate answer differences; divergence is not proof of poisoning.
- Ranks the fastest resolver that successfully answered both query names and adds manual IP-copy controls; system DNS configuration is never changed.
- Adds local DNS test history with 30-day retention and a 20-report cap, plus a clear-history action.
- Implemented matching DNS comparison output on Windows Electron and Android native Java.
- Restored the DNS SERVER INTELLIGENCE panel in the HTML view and added responsive comparison/history cards.
- Updated both platform builds to v1.13.0.


## v1.12.0 — DNS SERVER DISCOVERY & INTELLIGENCE
- Added a user-initiated resolver intelligence panel to NETWORK RADAR.
- Reads configured DNS server addresses from the active Windows interface or Android LinkProperties, then tests each configured IPv4 resolver directly using one DNS A query for example.com over UDP port 53.
- Adds fixed Cloudflare (1.1.1.1), Google Public DNS (8.8.8.8), and Quad9 (9.9.9.9) IPv4 reference resolvers for comparison, deduplicating configured matches.
- Displays resolver identity/source, direct response status, DNS response code, elapsed time, and returned A records; ranks responding resolvers by latency.
- Lists configured IPv6 DNS entries as skipped in this release rather than silently ignoring them.
- Results are retained as the latest local report in this app installation. No DNS settings are changed and no LAN-wide port scan is performed.
- Implemented direct UDP DNS query handling in Electron and the native Android Capacitor plugin.
- Updated both platform builds to v1.12.0.


## v1.11.0 — NETWORK FAILURE ISOLATION
- Expanded the manual connectivity report with the active interface, default IPv4 route, gateway, and configured DNS servers.
- Added exactly one ICMP echo test to the active private IPv4 gateway when available; a missing reply is reported as inconclusive because gateways may filter ping.
- Retained the system DNS lookup and two independent HTTPS/TLS requests, now with separate route, gateway, DNS, and web-path evidence.
- Added diagnosis guidance to distinguish likely DNS resolution failures, missing default routes, and HTTPS/TLS filtering or endpoint failures without claiming certainty from one probe.
- Implemented the same result contract in the Windows Electron main process and native Android Capacitor plugin.
- Diagnostics remain user-initiated and do not scan LAN peers, ports, credentials, or change network settings.
- Updated both platform build metadata to v1.11.0.


## v1.10.1 — WINDOWS STARTUP + ANDROID NATIVE BRIDGE HOTFIX
- Rebuilt the corrupted Windows Network Path PowerShell function as a valid line-array script; removed stray duplicated source fragments that prevented Electron's main process from parsing.
- Restored the Windows connectivity-diagnostics IPC handler and included gateway/DNS/default-route data in Network Radar results.
- Bundled the Capacitor 6 JavaScript runtime before app code and registered the Android NetworkRadar plugin through `Capacitor.registerPlugin('NetworkRadar')`, with a legacy shim fallback.
- Copied `capacitor.js` into both Android WebView assets and Windows desktop web assets so native plugin registration is available in static HTML builds.
- Incremented the release to v1.10.1 for fresh Windows and Android packages.


## v1.10.0 — NETWORK CONNECTIVITY DIAGNOSTICS
- Added a user-initiated system DNS lookup and two independent HTTPS connectivity checks to NETWORK RADAR on Windows and Android.
- Windows uses Node.js system DNS resolution and HTTPS requests through Electron's main process; Android uses InetAddress and HttpURLConnection in the native Capacitor plugin.
- Displays DNS resolution status, resolved addresses, HTTP status codes, and elapsed time for each HTTPS endpoint.
- HTTPS checks use fixed Microsoft and Google connectivity-check endpoints; success confirms reachability to at least one endpoint, not all websites.
- Diagnostics do not scan LAN hosts, ports, credentials, or change network settings.
- Updated release metadata and both platform build workflows to v1.10.0.


## v1.8.0 — NETWORK INTELLIGENCE / Observed LAN Map
- Added an interactive SVG Network Intelligence Dashboard inside NETWORK RADAR on Windows and Android.
- Plots the local scanning device and up to 18 recently observed peers from the existing Network Radar journal.
- Adds live counters for journaled peers, peers visible in the current observation window, ICMP responders, and records not seen recently.
- Shows directly connected subnet/interface scope chips and a selectable peer detail panel with observed IP, MAC, interface, neighbor state, and first/last-seen timestamps.
- Uses distinct visual states for ICMP responses, neighbor-only records, and historical records not seen recently.
- The map is a visualization of scan observations, not verified physical topology, router paths, or device-to-device connectivity.
- The dashboard adds no new network probes and remains within the existing private IPv4 scope and limits.
- Updated release metadata, documentation, and Windows/Android CI builds to v1.8.0.

## v1.7.0 — NETWORK RADAR / Persistent Local Journal
- Added a versioned on-device journal that survives closing and reopening BYTE PHANTOM on Windows and Android.
- Stores device first-seen / last-seen timestamps, current visibility state, and network-change events for up to 30 days.
- Caps retained history at 120 device records and 160 events to keep local storage bounded.
- Restores prior observations when Network Radar opens and marks older observations as NOT SEEN without treating that state as proof a device disconnected.
- Added JSON and CSV report copying for use in local files or spreadsheets, plus a clear-journal action.
- Network identifiers and timestamps remain in local app storage; reports are copied only after an explicit user action. No cloud sync or upload was added.
- Added responsive journal controls and first/last-seen timestamps to discovered-device cards.
- Updated release metadata and both platform CI builds to v1.7.0.

## v1.6.0 — NETWORK RADAR / Windows + Android Native Support
- Added a native Capacitor Java NetworkRadar plugin to the Android APK and registered it in MainActivity.
- Android now discovers directly connected private IPv4 subnets from its own active Wi-Fi/Ethernet interfaces.
- Android active sweeps send one ICMP echo request per target address using the system ping utility, then enrich results from /proc/net/arp and ip neigh when available.
- Added Android interface, subnet, target, responding-host, MAC, neighbor-state, and limitation data using the same response contract as Windows.
- Updated the shared UI bridge to use Electron IPC on Windows and the native Capacitor plugin on Android.
- The same live monitor now works on both platforms: neighbor refresh every 4 seconds, active rediscovery every 30 seconds, and events for new devices, IP changes, reappearance, and no-longer-visible nodes.
- Added an Android preparation script that installs the native Java files and verifies INTERNET / ACCESS_NETWORK_STATE manifest permissions after Capacitor project generation.
- No location, SSID, Wi-Fi scanning, or dangerous runtime permission is requested by this implementation.
- Kept private-LAN scope limited to /22 through /30 and a maximum of 1,022 host addresses per scan.
- Updated documentation and CI validation for both platform builds.

## v1.5.0 — NETWORK RADAR / Active LAN discovery
- Replaced passive-only neighbor-cache viewing with active private IPv4 host discovery on Windows.
- Builds target ranges from directly connected RFC1918 interfaces (/22 through /30), with a hard cap of 1,022 host addresses per active sweep.
- Sends one ICMP echo request per target host and enriches results with Windows ARP/neighbor-table MAC addresses and interface names.
- Adds continuous 4-second neighbor-table monitoring and a scheduled active rediscovery every 30 seconds.
- Adds live events for newly detected devices, IP-address changes, device reappearance, and nodes no longer visible in recent neighbor snapshots.
- Enlarged small UI font declarations by a further 10%.

## v1.4.1 — NETWORK RADAR / PowerShell command fix
- Fixed PowerShell command construction so the multiline Get-NetNeighbor filter is passed as valid script text.
- Set UTF-8 console output for interface names and neighbor metadata.
- Rebuilt both Windows and Android packages under the v1.4.1 version label.

## v1.4.0 — NETWORK RADAR / Passive LAN discovery
- Replaced the fictional NETWORK RADAR module with a real Windows-only passive IPv4 neighbor-cache reader.
- Lists private RFC1918 neighbor IP addresses, MAC addresses, interface aliases, and neighbor states.
- Lists active private IPv4 local interfaces and subnet prefixes.
- Documents that sleeping devices or uncached neighbors may not appear.
- Enlarged small UI and startup typography by 25%.
- Fixed the sidebar logo by embedding the image data directly in mark.svg and adding violet/cyan glow for Windows Electron rendering.
- Added a terminal command: radar.

## v1.3.0 — First Live Intelligence Module
- Added SYSTEM INTELLIGENCE, a real, read-only Windows host inventory.
- Reads Windows hostname and OS details, CPU model/core count, memory totals, disk capacity when available, and non-loopback IPv4 adapter metadata.
