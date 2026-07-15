/* Lesson 12 — SD-WAN Configuration and Monitoring */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 12, type: "single",
    q: "Which statement about the direction of traffic controlled by SD-WAN is true?",
    options: [
      "SD-WAN controls both egress and ingress traffic",
      "SD-WAN controls egress traffic only — return traffic may use a different link",
      "SD-WAN controls ingress traffic only",
      "SD-WAN only controls VPN traffic"
    ],
    answer: [1],
    explain: "SD-WAN controls egress traffic, not ingress. The return traffic may use a different link from the one SD-WAN chose for egress."
  },
  {
    lesson: 12, type: "single",
    q: "What is the most common SD-WAN use case where a site with multiple internet links steers internet traffic directly from the local site?",
    options: [
      "Remote internet access (RIA)",
      "Direct internet access (DIA), also known as local breakout",
      "Hub-and-spoke backhaul",
      "ADVPN"
    ],
    answer: [1],
    explain: "DIA (local breakout) is arguably the most common SD-WAN use case: a site with multiple underlay internet links steers internet traffic across them, usually with strict security policies since traffic leaves the organization locally."
  },
  {
    lesson: 12, type: "single",
    q: "What is the main reason to use remote internet access (RIA)?",
    options: [
      "To reduce latency for internet traffic",
      "To centralize security inspection and internet access on the hub",
      "To avoid using IPsec tunnels",
      "To eliminate the need for firewall policies on spokes"
    ],
    answer: [1],
    explain: "With RIA (remote breakout), spoke internet traffic is backhauled through overlay links and breaks out at the hub. The most common reason is centralizing security inspection and internet access on a high-end hub FortiGate, reducing costs and administrative overhead. RIA can also serve as DIA backup."
  },
  {
    lesson: 12, type: "multi",
    q: "Which two statements about underlay and overlay links are true? (Choose two.)",
    options: [
      "Underlays are physical links from an ISP, such as fiber, MPLS, or LTE",
      "Overlays are virtual links built on top of underlays, such as IPsec tunnels",
      "Overlay traffic is always restricted to the ISP routing policies",
      "Underlays are always encrypted by the ISP"
    ],
    answer: [0, 1],
    explain: "Underlays are the ISP physical links (cable, DSL, fiber, MPLS, 3G/4G/5G/LTE, ATM); their addressing must be routable in the ISP network and traffic is usually not encrypted by the ISP. Overlays (e.g. IPsec tunnels) are virtual links on top of underlays, free from ISP routing restrictions and protected by IPsec."
  },
  {
    lesson: 12, type: "single",
    q: "What is the default SD-WAN zone that FortiGate creates and cannot be deleted?",
    options: ["underlay", "overlay", "virtual-wan-link", "sd-wan-default"],
    answer: [2],
    explain: "FortiGate creates the virtual-wan-link zone by default; it can't be deleted and contains any SD-WAN member not explicitly assigned to a user-defined zone."
  },
  {
    lesson: 12, type: "single",
    q: "Which statement about firewall policies for SD-WAN traffic is true?",
    options: [
      "Policies can reference individual SD-WAN members",
      "Policies must reference SD-WAN zones and cannot reference individual SD-WAN members",
      "SD-WAN traffic does not require firewall policies",
      "Policies must use the any interface"
    ],
    answer: [1],
    explain: "Firewall policies for SD-WAN traffic must reference SD-WAN zones — you can't use individual SD-WAN members. Referencing zones simplifies configuration by avoiding duplicate policies."
  },
  {
    lesson: 12, type: "multi",
    q: "Which two statements about performance SLAs are true? (Choose two.)",
    options: [
      "Active monitoring sends probes (every 500 ms by default) to one or two beacon servers",
      "Only active monitoring can detect whether a link is alive or dead",
      "Passive monitoring sends ICMP probes every second",
      "SLA targets are mandatory in every performance SLA"
    ],
    answer: [0, 1],
    explain: "Performance SLAs monitor member state and measure packet loss, latency, and jitter. Active monitoring probes servers periodically (default 500 ms, up to two servers); passive monitoring uses real traffic (policies with passive-wan-health-measurement); Prefer Passive probes only when there's no traffic. Only active monitoring detects alive/dead. SLA targets are optional."
  },
  {
    lesson: 12, type: "single",
    q: "Which SD-WAN rule strategy prefers the member that meets the configured SLA target, using cost and configuration order as tiebreakers?",
    options: ["Manual", "Best quality", "Lowest cost (SLA)", "Spillover"],
    answer: [2],
    explain: "Lowest cost (SLA) prefers members meeting the SLA target; if several meet it, member cost and then configuration order break the tie. Manual prefers members by configuration order (no metrics); Best quality prefers the best performing member based on the configured quality criteria."
  },
  {
    lesson: 12, type: "single",
    q: "Which strategies can be combined with load balancing in SD-WAN rules?",
    options: [
      "Best quality and Manual",
      "Manual and Lowest cost (SLA)",
      "Best quality and Lowest cost (SLA)",
      "Only the implicit rule supports load balancing"
    ],
    answer: [1],
    explain: "You can combine Manual and Lowest cost (SLA) with load balancing. With Manual + load balancing, traffic is distributed across all members that are up; with Lowest cost (SLA) + load balancing, across all members that meet the SLA target."
  },
  {
    lesson: 12, type: "single",
    q: "During the SD-WAN rule lookup, the FIB best match for the destination resolves to an interface that is NOT an SD-WAN member. What does FortiGate do?",
    options: [
      "It forwards the packet through that interface anyway",
      "It skips the rule and moves on to the next one",
      "It drops the packet",
      "It uses the implicit rule immediately"
    ],
    answer: [1],
    explain: "Key routing principle: SD-WAN rules are skipped if the best route to the destination isn't an SD-WAN member. FortiGate then checks the next rule; if all rules are skipped, standard FIB routing applies (the implicit rule equals standard FIB lookup)."
  },
  {
    lesson: 12, type: "single",
    q: "How does the implicit SD-WAN rule load balance traffic by default?",
    options: ["By volume", "By source IP", "By sessions", "By spillover"],
    answer: [1],
    explain: "The implicit rule — always at the bottom of the rule list — load balances traffic across all available SD-WAN members by Source IP by default. Other options: Source-Destination IP, Sessions, Volume, or Spillover."
  },
  {
    lesson: 12, type: "single",
    q: "Which statement about regular policy routes and SD-WAN rules is true?",
    options: [
      "SD-WAN rules take precedence over policy routes",
      "Regular policy routes have precedence over SD-WAN rules and over any routes in the FIB",
      "Policy routes are checked after the FIB",
      "Policy routes and SD-WAN rules cannot coexist"
    ],
    answer: [1],
    explain: "Policy routes have precedence over SD-WAN rules and FIB routes — if a packet matches a valid policy route, FortiGate doesn't check SD-WAN rules or the FIB. That's why it's best practice to narrow policy route matching criteria as much as possible."
  },
  {
    lesson: 12, type: "single",
    q: "When a policy route action is Forward Traffic, what makes the policy route invalid and therefore skipped?",
    options: [
      "The absence of a matching route in the FIB for the destination, outgoing interface, and gateway",
      "A missing source address",
      "An SLA target not met",
      "The interface being an SD-WAN member"
    ],
    answer: [0],
    explain: "With Forward Traffic as the action, the destination address, outgoing interface, and gateway settings must match a route in the FIB; otherwise the policy route is considered invalid and skipped."
  },
  {
    lesson: 12, type: "single",
    q: "What is the default distance of a static route that references an SD-WAN zone?",
    options: ["1", "5", "10", "15"],
    answer: [0],
    explain: "Static routes for SD-WAN zones get distance 1 by default (administrators usually want SD-WAN routes preferred over other FIB routes); FortiOS installs one route per zone member (ECMP). Per-member static routes have a default distance of 10."
  },
  {
    lesson: 12, type: "single",
    q: "In the Forward Traffic logs, the SD-WAN Rule Name column is empty for a session. What does this mean?",
    options: [
      "SD-WAN is disabled",
      "The session matched the implicit SD-WAN rule and was routed by standard FIB routing",
      "The log is corrupted",
      "The session was blocked"
    ],
    answer: [1],
    explain: "The Implicit SD-WAN rule name does not appear in the SD-WAN Rule Name column — when traffic is steered by the implicit rule, the field remains empty. The SD-WAN Quality column identifies the member selected and the reason."
  },
  {
    lesson: 12, type: "single",
    q: "Which CLI command displays SD-WAN rules as policy routes, including hit count, member preference, and the vwl_service/vwl_mbr fields?",
    options: [
      "`diagnose firewall proute list`",
      "`get router info sdwan`",
      "`diagnose sys sdwan rules`",
      "`show system sdwan`"
    ],
    answer: [0],
    explain: "diagnose firewall proute list shows the policy routes created by SD-WAN rules: vwl_service (the rule) and vwl_mbr (the member), the oif list sorted by preference, rule hit count, and last hit time. The ID matches the one shown in debug flow output."
  },
  {
    lesson: 12, type: "single",
    q: "In `diagnose sys session list` output, which fields indicate the SD-WAN member and rule in use?",
    options: [
      "policy_id and app_id",
      "sdwan_mbr_seq and sdwan_service_id",
      "vwl_zone and vwl_member",
      "oif_id and rule_id"
    ],
    answer: [1],
    explain: "sdwan_mbr_seq indicates the SD-WAN member ID and sdwan_service_id the SD-WAN rule ID in use. If the session matched the implicit rule (standard FIB routing), those fields do not appear."
  },
  {
    lesson: 12, type: "single",
    q: "On the Performance SLAs monitoring page, what does a green up arrow next to a member indicate?",
    options: [
      "All SLA targets are being met",
      "The server is responding to the health check, regardless of packet loss, latency, or jitter values",
      "The member has the lowest cost",
      "The member is the preferred member"
    ],
    answer: [1],
    explain: "The green up arrow only indicates that the server is responding to the health check — it is NOT an indication that SLAs are met. Missed SLA target metrics are highlighted in red, and graphs show the last minute of packet loss, latency, and jitter."
  },
  {
    lesson: 12, type: "single",
    q: "How can FortiGate automatically adjust the upstream and downstream speeds of SD-WAN links?",
    options: [
      "By reading the interface speed setting",
      "Using the SD-WAN bandwidth monitoring service to run speed tests against FortiGuard",
      "By querying the ISP via SNMP",
      "Using LLDP negotiation"
    ],
    answer: [1],
    explain: "Administrators can define link speeds manually, or configure FortiGate to use the SD-WAN bandwidth monitoring service to run speed tests against FortiGuard and automatically adjust upstream/downstream speeds based on the results. A hub can also run speed tests against spokes for tunnel shaping."
  },
  {
    lesson: 12, type: "single",
    q: "Which matching criterion for SD-WAN rules is hidden on the GUI by default and must be enabled from the CLI?",
    options: ["Type of Service (ToS)", "Application", "Internet service", "Source user"],
    answer: [1],
    explain: "SD-WAN rules can match source IP/interface/user, destination IP/protocol/port, internet service, application (single, category, or group), and ToS. The application criteria field is not displayed on the GUI by default — enable its visibility from the CLI under config system global."
  }
);
