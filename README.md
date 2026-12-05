# BYTE PHANTOM v1.26.0

**DIGITAL GHOST · CYBERSECURITY & NETWORK INTELLIGENCE**

BYTE PHANTOM is a local-first Cybersecurity & Network Intelligence workstation for Windows and Android. Version 1.26.0 adds a cross-platform SECURITY POSTURE AUDIT with read-only checks for Microsoft Defender, Secure Boot, BitLocker, UAC and Windows update metadata, plus Android security patch, screen-lock, storage-encryption and app-build signals. Unsupported values are reported as unavailable rather than guessed.

## v1.26.0 — SECURITY POSTURE AUDIT
- Replaced the final fictional training card with a live cross-platform read-only security posture audit; 12-card catalogue preserved.
- Windows: Microsoft Defender, real-time protection, signature age, Secure Boot (when supported), BitLocker volume protection, UAC and latest installed hotfix.
- Android: security patch level, secure-screen-lock signal, storage encryption, target SDK and BYTE PHANTOM debug/version metadata.
- No remediation, settings changes, elevation, network probes or additional Android permissions. Play Protect and bootloader state remain explicitly unavailable.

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

## v1.17.0 — OUTAGE WATCH CONFIRMATION + NETWORK QUALITY TREND

- One qualifying failed check is marked pending; two consecutive qualifying failures are required to open an incident.
- Two consecutive successful HTTPS checks are required to confirm recovery. An intervening failure or inconclusive probe resets the pending recovery streak.
- Records successful DNS lookup latency, HTTPS successful-endpoint median latency, and gateway ICMP reply latency when available.
- Displays recent latency samples and rolling medians based on up to 12 successful observations per metric.
- Incident history records the first observed failure time and the later confirmation time. Local samples and JSON/CSV exports include the confirmation and latency fields.
- Monitoring still runs only while NETWORK RADAR is open and the app remains active; it is not a background system service.


## v1.15.0 hotfix

This patch repairs the Windows Electron main-process syntax error, restores the Windows diagnostics IPC route, and packages the Capacitor JavaScript runtime so the Android Network Radar plugin is registered and callable from the static HTML interface. Rebuild/install this patch rather than reusing a v1.10.0 APK or EXE.

## v1.15.0 — layered connectivity diagnosis

The Network Radar connectivity report now adds the active route/interface snapshot, one ICMP echo to the active private IPv4 gateway (when available), system DNS resolution for `example.com`, and two independent HTTPS/TLS checks. The report offers cautious interpretation: a gateway that does not answer ping may still forward traffic, and success against either HTTPS endpoint does not guarantee every site is reachable. These checks are started only by the operator and do not scan LAN peers or ports.

## v1.15.0 — DNS SERVER DISCOVERY & INTELLIGENCE

NETWORK RADAR includes a manual DNS stability and integrity test. It reads the active interface DNS list, tests each configured IPv4 resolver and compares it with Cloudflare (`1.1.1.1`), Google Public DNS (`8.8.8.8`), and Quad9 (`9.9.9.9`). Each resolver receives three direct DNS A-query samples for `example.com` and three for `iana.org` over UDP port 53. For each name, a repeat-stable answer requires at least two successful samples with the same normalized A-record set. The report shows sample success rate, answer consistency, median latency, latency range and median absolute deviation jitter. Cross-resolver comparison uses repeat-stable sets only. A resolver with varying repeated answers is marked inconclusive; DNS variation can be caused by load balancing, CDNs, GeoDNS, split-horizon policy or transient conditions and is not proof of poisoning. Recommendation is restricted to resolvers that return repeat-stable answers for both names and is ranked by median latency. Users can copy the IP manually; BYTE PHANTOM does not change system DNS settings. The last 20 report summaries are retained locally for up to 30 days, and the last eight tests appear as a response-rate bar trend. Configured IPv6 DNS entries are listed as skipped. No LAN-wide port scan is performed. The DNS FAILOVER CONTROL panel lets the user select only a repeat-stable IPv4 resolver. On Windows, applying a resolver changes only the active IPv4 default-route adapter, requires explicit in-app confirmation and a Windows UAC Administrator prompt, saves the original DNS mode (automatic/DHCP or static) and server list locally, then verifies the applied address. RESTORE ORIGINAL DNS returns to the saved mode/list; if the DNS values were changed outside BYTE PHANTOM after apply, a second confirmation is required before overwriting them. On Android, BYTE PHANTOM displays current DNS and opens system wireless/network settings so the user can edit DNS manually. The app does not use root privileges or create a VPN.

## v1.15.0 — DNS integrity review and history

The new DNS SERVER INTELLIGENCE panel compares A-record answers from two public names across the configured DNS list and three fixed public references. It marks non-public addresses and deviations from a clear peer majority, with an explicit warning that differences can have benign causes such as CDNs and GeoDNS. It recommends the fastest resolver that answered both names and lets the operator copy its IP, but does not apply the DNS configuration. Test summaries are stored locally for 30 days, up to 20 entries.

## Real modules

### NETWORK RADAR — Windows + Android

The same interface and live monitoring logic now work on both platforms:

- Windows: Electron IPC, Windows private IPv4 interface enumeration, one ICMP echo request per target, and Get-NetNeighbor MAC/interface enrichment.
- Android: a local Capacitor Java plugin enumerates private IPv4 interfaces, runs one ICMP echo request per target through the Android system ping utility, and reads /proc/net/arp plus ip neigh for MAC and neighbor-state data.
- The UI refreshes neighbor data every 4 seconds and schedules an active rediscovery every 30 seconds.
- Live events include new devices, IP address changes, reappearing devices, and nodes no longer visible in recent neighbor snapshots.
- Device records retain first-seen / last-seen timestamps and visibility state across app restarts.
- A local journal keeps up to 120 devices and 160 events for up to 30 days; reports can be copied as JSON or CSV, and the journal can be cleared from the radar panel.
- Each result includes subnet scopes, addresses targeted, probe counts, responding hosts, MAC addresses where available, and skipped-scope warnings.
- The Network Intelligence Dashboard plots up to 18 peers from the local journal and classifies them as ICMP responders, neighbor records, or not seen recently.
- Selecting a plotted peer shows its observed IP/MAC/interface/state and first/last-seen timestamps. The map lines describe scan observation relationships only; they are not physical links or confirmed router paths.

**Scope and safety:** active discovery is restricted to RFC1918 private IPv4 subnets directly connected to the scanning device, with prefix lengths /22 through /30 and a maximum of 1,022 host addresses per scan. Each active sweep sends one ICMP echo request per target. The app does not scan ports, test credentials, exploit devices, scan the public internet, elevate privileges, or change network settings. An entry marked "NOT SEEN" is not proof that a device disconnected.

This cannot guarantee a complete list of every client connected to a router. Sleeping/offline devices, filtered ICMP, client isolation, separate VLANs/subnets, OEM restrictions, and unavailable ARP data can hide devices. For a definitive router client inventory, a supported router-management API is needed.

**Android emulator note:** an emulator may expose only its virtual NAT subnet. A physical phone scans the Wi-Fi/Ethernet LAN to which that phone is connected.

**Local journal privacy:** the app stores IP/MAC/interface metadata and observation timestamps in this installation's local storage only. It does not sync or upload them. JSON and CSV reports are placed on the clipboard only after you press the matching copy action. The network map reads this same local journal and scan result; it performs no additional probes.

#### NETWORK CONNECTIVITY DIAGNOSTICS — Windows + Android

The operator can explicitly run a layered connectivity check from NETWORK RADAR. It reads the active interface, default route, gateway, and configured DNS servers; sends one ICMP echo to the active private IPv4 gateway when available; resolves `example.com` through the system resolver; and makes two HTTPS GET checks against fixed Microsoft and Google connectivity-check endpoints. A gateway that does not reply may simply filter ICMP. Each HTTPS result includes status, latency, and error details; success confirms reachability only to that endpoint, not every website. Diagnostics do not scan LAN hosts or ports, test credentials, or change network settings.

## SYSTEM INTELLIGENCE — Windows desktop

Reads local Windows hostname and OS details, CPU model/core count, memory totals, system-volume capacity when available, and non-loopback IPv4 adapter metadata. It remains Windows-only; NETWORK RADAR is cross-platform.

## Android permissions and native bridge

The Android app includes a small local Capacitor Java plugin registered from MainActivity. It uses only these normal Android permissions:

- INTERNET
- ACCESS_NETWORK_STATE

No location, nearby Wi-Fi, camera, or SSID permission is requested. The preparation script installs the plugin and verifies the manifest permissions after the Capacitor project is generated.

## Module status

The live modules include SYSTEM INTELLIGENCE, NETWORK RADAR, DEVICE INVENTORY, POWER & BATTERY INTELLIGENCE, FILE INTEGRITY, PROCESS INTELLIGENCE, CREDENTIAL LAB, FIREWALL INTELLIGENCE and CAMERA PRIVACY AUDIT. Three remaining operation cards are clearly labelled simulations.
- IP TRACE
- DEVICE INFILTRATION
- FIREWALL BREACH
- PASSWORD CRACKER
- CAMERA ACCESS
- SATELLITE LINK
- MAINFRAME OVERRIDE
- DATA EXTRACTION
- DIGITAL FORENSICS
- ENCRYPTION BREAKER

Future real modules will be limited to the local machine or systems the operator owns or is explicitly authorized to assess.

## Visual system

- Matrix glyph rain and persistent ASCII overlays
- Host radar, targeting reticle, telemetry plates, scanline and neon-edge effects
- Small interface text was enlarged in v1.4.0 and enlarged by a further 10% in v1.5.0
- Self-contained sidebar logo rendering with violet/cyan glow
- Responsive dashboard, operation windows, activity history, and terminal
- Original procedural audio with independent music/effects controls

## Windows desktop build

Requirements: Node.js 24+.

~~~powershell
npm install
npm run desktop:dev
npm run desktop:build
~~~

Portable x64 executable:

**BYTE-PHANTOM-v1.25.0-Windows-x64.exe**

The GitHub Actions workflow uploads a version-named artifact. The EXE is portable and does not require a separate installer. It is not code-signed, so Windows SmartScreen may show an unverified publisher warning.

## Android debug build

Requirements: Node.js 24+, JDK 17, Android SDK.

~~~powershell
npm install
npx cap add android
npx cap sync android
npm run android:prepare
cd android
.\gradlew.bat assembleDebug
~~~

CI artifact:

**BYTE-PHANTOM-v1.25.0-Android-debug.apk**

This is a debug APK for testing, not a Play Store release.

## Version records

- Root file: VERSION
- Runtime metadata: web/version.json
- Package version: package.json
- Change history: CHANGELOG.md
