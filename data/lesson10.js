/* Lesson 10 — Intrusion Prevention and Application Control */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 10, type: "multi",
    q: "Which two are components of the FortiGate IPS? (Choose two.)",
    options: [
      "IPS signatures, including rate-based signatures for anomaly detection",
      "Protocol decoders that parse packets according to protocol specifications",
      "The DHCP relay agent",
      "The WAD proxy daemon"
    ],
    answer: [0, 1],
    explain: "IPS components include IPS signatures (databases for known attacks; rate-based signatures detect anomalies), protocol decoders (detect network errors and protocol anomalies), and the IPS engine — which is also responsible for application control, flow-based antivirus, web filtering, and email filtering."
  },
  {
    lesson: 10, type: "single",
    q: "What is a FortiGate IPS sensor?",
    options: [
      "A hardware module for packet capture",
      "A collection of IPS signatures and filters that define what the IPS engine scans when applied",
      "A FortiGuard subscription",
      "A physical interface in sniffer mode"
    ],
    answer: [1],
    explain: "An IPS sensor is a collection of IPS signatures and filters defining the scope of what the IPS engine will scan. Signature sets are manually selected; filter sets are based on attributes like target, severity, protocol, OS, and application. Custom signatures are also possible."
  },
  {
    lesson: 10, type: "multi",
    q: "In which two cases should you change the default action of an IPS signature? (Choose two.)",
    options: [
      "When your software vendor releases a security patch, so scanning for that exploit wastes resources",
      "When a custom application inadvertently triggers a signature (false positive)",
      "Whenever a new FortiGuard package is downloaded",
      "When the signature severity is critical"
    ],
    answer: [0, 1],
    explain: "The default action is often correct except when: a vendor patch makes the exploit scan unnecessary, or a custom application triggers false positives — you can change the action while FortiGuard modifies the signature."
  },
  {
    lesson: 10, type: "single",
    q: "How does the IPS engine evaluate the filters and signatures in a sensor?",
    options: [
      "All entries are evaluated and the strictest action wins",
      "Top-down; it applies the first match and skips subsequent filters",
      "Bottom-up",
      "By severity, highest first"
    ],
    answer: [1],
    explain: "Like firewall policy matching, the engine evaluates filters and signatures top-down and applies the first match, skipping subsequent filters. Position the most likely matching entries at the top; avoid too many filters (CPU) or very large signature groups (RAM)."
  },
  {
    lesson: 10, type: "single",
    q: "During a false-positive outbreak, which feature lets you bypass specific endpoints for a specific signature?",
    options: [
      "Rate-based signatures",
      "IP exemptions configured on individual signatures",
      "Botnet scanning",
      "Fail-open mode"
    ],
    answer: [1],
    explain: "You can configure IP exemptions on individual signatures only (each signature can have multiple exemptions) to temporarily bypass affected endpoints while investigating the false positive. Another option is adding the signature individually with action Monitor."
  },
  {
    lesson: 10, type: "single",
    q: "Which IPS action generates a TCP RST packet whenever the signature is triggered?",
    options: ["Block", "Reset", "Quarantine", "Monitor"],
    answer: [1],
    explain: "Reset generates a TCP RST packet when the signature triggers. Block silently drops the traffic, Monitor allows and logs, Quarantine blocks the attacker's IP for a configurable duration, and Default uses the signature's default action."
  },
  {
    lesson: 10, type: "single",
    q: "What does the `signature-hold-time` mechanism do for new FortiGuard IPS signatures?",
    options: [
      "Delays the download of new signatures",
      "Temporarily sets the action of new signatures to Monitor to avoid false positives, logging 'signature is on hold'",
      "Quarantines all matching traffic",
      "Disables old signatures"
    ],
    answer: [1],
    explain: "By enabling override-signature-hold-by-id, actions for new FortiGuard IPS signatures are put on hold: during the signature-hold-time the action is set to Monitor to avoid false positives, and logs include the message 'signature is on hold'."
  },
  {
    lesson: 10, type: "single",
    q: "Why should you use deep inspection with IPS to get maximum benefit?",
    options: [
      "IPS cannot run without SSL inspection",
      "Certain vulnerabilities apply only to encrypted connections, and FortiGate can't reliably identify threats if it can't parse the payload",
      "Deep inspection reduces CPU usage",
      "IPS signatures are encrypted"
    ],
    answer: [1],
    explain: "Certain vulnerabilities apply only to encrypted connections. FortiGate can't reliably identify the threat if it can't parse the payload, so an SSL inspection profile — usually deep-inspection — is needed for maximum IPS benefit."
  },
  {
    lesson: 10, type: "single",
    q: "Using `diagnose test application ipsmonitor`, CPU usage drops after enabling IPS bypass mode (option 5). What does this indicate?",
    options: [
      "A defect in the IPS engine",
      "The volume of traffic being inspected is too high for that FortiGate model",
      "The signatures are corrupted",
      "Fail-open is enabled"
    ],
    answer: [1],
    explain: "Option 5 enables IPS bypass mode (engine running but not inspecting). If CPU decreases, the inspected traffic volume is too high for the model. If CPU stays high, it points to an IPS engine problem to report to Fortinet support. Option 99 restarts all IPS processes correctly; option 1 shows engine status; option 2 disables/enables the engine."
  },
  {
    lesson: 10, type: "single",
    q: "What happens when IPS enters fail-open mode with the fail-open setting DISABLED (the default)?",
    options: [
      "New packets pass through without inspection",
      "New packets are dropped",
      "The FortiGate reboots",
      "All sessions are quarantined"
    ],
    answer: [1],
    explain: "IPS goes into fail-open when its socket buffer is full. If fail-open is enabled, some new packets pass uninspected; by default it is disabled and new packets are dropped. Fail-open is recommended only where availability takes precedence over security, such as a datacenter. Frequent fail-open events mean IPS can't keep up with traffic."
  },
  {
    lesson: 10, type: "single",
    q: "Which inspection mode does application control always use?",
    options: [
      "Proxy-based",
      "Flow-based, because it uses the IPS engine",
      "Certificate-based",
      "It depends on the firewall policy mode"
    ],
    answer: [1],
    explain: "Application control can be configured on proxy-based and flow-based policies, but because it uses the IPS engine — which uses flow-based inspection — the inspection is always flow-based."
  },
  {
    lesson: 10, type: "single",
    q: "Why is application control better suited than port-based rules for detecting P2P protocols?",
    options: [
      "P2P uses fixed well-known ports",
      "P2P protocols use port randomization, pinholes, and changing encryption patterns, which pattern-based detection can still identify",
      "P2P traffic is always unencrypted",
      "Application control blocks all UDP"
    ],
    answer: [1],
    explain: "Application control matches known transmission patterns and doesn't rely on protocol states, ports, or IPs. P2P protocols use port randomization, pinholes, and changing encryption techniques, making them evasive for port-based controls but detectable by application control."
  },
  {
    lesson: 10, type: "single",
    q: "What advantage does the hierarchical structure of the FortiGuard application control signature database provide?",
    options: [
      "Faster downloads of the signature package",
      "Granular inspection of subapplications — for example, blocking Meta applications while allowing Meta chat",
      "Automatic classification of unknown applications",
      "Smaller memory footprint"
    ],
    answer: [1],
    explain: "The database is organized hierarchically, enabling inspection of subapplication traffic with more granularity — e.g., blocking Meta applications while allowing users to collaborate using Meta chat."
  },
  {
    lesson: 10, type: "single",
    q: "Which application control action blocks traffic from the suspected source until an expiration time is reached?",
    options: ["Block", "Quarantine", "Reset", "Monitor"],
    answer: [1],
    explain: "Quarantine blocks the traffic from the suspected source until the expiration time is reached, and generates a log. Allow passes without logging; Monitor passes and logs; Block drops and logs."
  },
  {
    lesson: 10, type: "single",
    q: "In what order does the application control profile scan traffic?",
    options: [
      "Categories first, then overrides",
      "Application and filter overrides first (top-down), then categories",
      "Alphabetically by application name",
      "By signature severity"
    ],
    answer: [1],
    explain: "The application control profile considers application and filter overrides first — looking for a match from the top of the list, like firewall policies — and then applies the actions configured for the categories."
  },
  {
    lesson: 10, type: "single",
    q: "An application override sets Dailymotion to Monitor, but a filter override blocking excessive-bandwidth applications is placed ABOVE it. What happens to Dailymotion traffic?",
    options: [
      "It is monitored, because application overrides always win",
      "It is blocked, because the priority (order) of application and filter overrides takes precedence",
      "It is allowed without logging",
      "It is quarantined"
    ],
    answer: [1],
    explain: "The order in which application and filter overrides are placed takes precedence. With the excessive-bandwidth filter override above the Dailymotion application override, Dailymotion (an excessive-bandwidth app) is blocked even though it is set to Monitor below."
  },
  {
    lesson: 10, type: "single",
    q: "Can a web filtering exemption bypass application control?",
    options: [
      "Yes, exempt bypasses all checks including application control",
      "No — application control occurs before web filtering, so the web filtering exemption cannot bypass it",
      "Only in proxy mode",
      "Only for HTTPS traffic"
    ],
    answer: [1],
    explain: "Static URL filtering's exempt action bypasses subsequent security checks, but application control occurs before web filtering — so a web filtering exemption cannot bypass application control. Conversely, web filtering doesn't check application control overrides and can still block apps allowed there."
  },
  {
    lesson: 10, type: "single",
    q: "What does the 'Block applications detected on non-default ports' option do?",
    options: [
      "Blocks all traffic on ports above 1024",
      "Compares the ports used by the application with those defined in FortiGuard application signatures and blocks traffic that doesn't match",
      "Forces applications to use port 443",
      "Enables network protocol enforcement"
    ],
    answer: [1],
    explain: "With this option enabled, FortiGate compares the ports used by the application against the ports defined in the FortiGuard application signatures, and blocks the traffic if it does not match. Network Protocol Enforcement is a separate option that allowlists services on known ports."
  },
  {
    lesson: 10, type: "single",
    q: "For which type of applications can FortiGate display a block page explaining why the application was blocked?",
    options: [
      "All applications",
      "HTTP/HTTPS-based applications (HTTPS requires deep inspection); for others FortiGate just drops packets or resets the connection",
      "Only P2P applications",
      "Only cloud applications"
    ],
    answer: [1],
    explain: "Replacement messages work for HTTP-based applications (and HTTPS-based ones when deep inspection is enabled). The block page shows the signature, category, URL, username/group if authenticated, and the policy UUID. For non-HTTP/HTTPS applications, FortiGate only drops packets or resets the TCP connection."
  },
  {
    lesson: 10, type: "single",
    q: "Where can you drill down to view sessions and bytes for traffic matching a specific application?",
    options: [
      "Dashboard > FortiView Applications",
      "System > Feature Visibility",
      "Policy & Objects > Services",
      "Network > Packet Capture"
    ],
    answer: [0],
    explain: "On the Dashboard > FortiView Applications page you can check traffic matching application control profiles, select a specific application, and drill down to view session and byte information."
  }
);
