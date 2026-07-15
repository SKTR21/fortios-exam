/* Lesson 11 — IPsec VPN */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 11, type: "multi",
    q: "Which two are core benefits provided by IPsec VPNs? (Choose two.)",
    options: [
      "Authentication, to verify the identity of both ends",
      "Confidentiality (encryption), so only the intended recipient can read the message",
      "Bandwidth aggregation across ISPs",
      "Automatic certificate enrollment"
    ],
    answer: [0, 1],
    explain: "IPsec VPNs provide three key benefits: authentication (verify the identity of both ends), data integrity/HMAC (prove data hasn't been tampered with), and confidentiality/encryption (only the intended recipient can read the message)."
  },
  {
    lesson: 11, type: "single",
    q: "Why does FortiGate NOT use the AH protocol (IP protocol 51)?",
    options: [
      "AH is not part of the IPsec RFC",
      "AH does not offer encryption",
      "AH is incompatible with IKEv1",
      "AH requires a special license"
    ],
    answer: [1],
    explain: "The IPsec RFC mentions AH, but AH does not offer encryption — an important benefit. Therefore FortiGate does not use AH, and you don't need to allow IP protocol 51 through firewalls."
  },
  {
    lesson: 11, type: "single",
    q: "Which ports do standard IKE and IKE NAT-T traffic use by default?",
    options: [
      "UDP 500 and UDP 4500",
      "TCP 500 and TCP 4500",
      "UDP 500 and TCP 443",
      "UDP 4500 and UDP 500"
    ],
    answer: [0],
    explain: "Standard IKE uses UDP 500 and IKE NAT-T uses UDP 4500. Custom ports can be configured on the CLI, but FortiGate always listens on UDP 4500 regardless, so it can negotiate NAT-T tunnels on custom and standard ports."
  },
  {
    lesson: 11, type: "single",
    q: "Why is IPsec transport mode usually used only for end-to-end (client-to-client) VPNs?",
    options: [
      "It is slower than tunnel mode",
      "After removing the VPN headers, the packet has no second IP header inside, so it is not routable further",
      "It doesn't support encryption",
      "It requires certificates"
    ],
    answer: [1],
    explain: "Transport mode encapsulates and protects layer 4 and above without adding a new IP header. Once unwrapped, the packet can't be routed further. Tunnel mode encapsulates the entire IP packet and adds a new IP header, so the original packet can continue its journey."
  },
  {
    lesson: 11, type: "multi",
    q: "Which two statements about IKEv2 compared to IKEv1 are true? (Choose two.)",
    options: [
      "IKEv2 supports NAT-T natively and requires peers to acknowledge exchanged messages",
      "IKEv2 supports traffic selector narrowing, letting the responder choose a subset of the proposed traffic",
      "IKEv2 supports XAuth",
      "IKEv2 uses main and aggressive modes"
    ],
    answer: [0, 1],
    explain: "IKEv2 supports NAT-T natively (IKEv1 as an extension), is more reliable because messages must be acknowledged, supports EAP (equivalent to XAuth, but pass-through only in FortiOS), asymmetric authentication, and traffic selector narrowing. Main/aggressive modes and XAuth are IKEv1 concepts."
  },
  {
    lesson: 11, type: "single",
    q: "Which SA is negotiated during IKE phase 1, and what is it used for?",
    options: [
      "The IPsec SA, used to encrypt user data",
      "The IKE SA, used to set up a secure channel for negotiating the IPsec SAs",
      "The ESP SA, used to authenticate peers",
      "The AH SA, used for data integrity"
    ],
    answer: [1],
    explain: "Phase 1 negotiates the IKE SA — bidirectional, using the same session key for inbound and outbound — which sets up the secure channel used to negotiate the phase 2 (IPsec) SAs. The IPsec SAs are used to encrypt/decrypt tunnel data, one per direction."
  },
  {
    lesson: 11, type: "single",
    q: "In a dial-up IPsec VPN, which peer can initiate the VPN connection?",
    options: [
      "Either peer",
      "Only the dial-up client, because the dial-up server does not know the remote peer's address",
      "Only the dial-up server",
      "The FortiGuard network"
    ],
    answer: [1],
    explain: "With remote gateway set to Dialup User, the server doesn't know the remote peer's (dynamic) IP address, so only the dial-up client can initiate the tunnel. One dial-up server configuration can serve many tunnels from remote offices or users."
  },
  {
    lesson: 11, type: "multi",
    q: "Which two are advantages of a hub-and-spoke VPN topology over full mesh? (Choose two.)",
    options: [
      "Easier configuration management",
      "Branch office devices need fewer resources because they maintain only one tunnel",
      "Lower latency between branches",
      "No single point of failure"
    ],
    answer: [0, 1],
    explain: "Hub-and-spoke is easy to manage and only the hub FortiGate must be powerful; spokes maintain a single tunnel. Disadvantages: branch-to-branch traffic through the hub is slower, and if the hub fails, VPN failure is company-wide. Mesh has less latency and is more fault-tolerant but more expensive."
  },
  {
    lesson: 11, type: "single",
    q: "How many tunnels in total are needed for a full mesh topology of five FortiGate devices?",
    options: ["5", "10", "20", "25"],
    answer: [2],
    explain: "In full mesh, every location connects to every other: with five devices you configure four tunnels per device, for a total of 20 tunnels (per the study guide's count of configured tunnel endpoints)."
  },
  {
    lesson: 11, type: "single",
    q: "What does IKE Mode Config do?",
    options: [
      "Negotiates the encryption algorithms",
      "Assigns network settings such as IP address, netmask, and DNS servers to dial-up clients over IKE messages, similar to DHCP",
      "Configures the routing table",
      "Detects NAT devices along the path"
    ],
    answer: [1],
    explain: "IKE Mode Config is similar to DHCP: a server assigns network settings (IP, netmask, DNS) to clients over IKE. With Remote Gateway set to Dialup User, FortiGate acts as mode config server; it's enabled by default on FortiClient but must be manually enabled on FortiGate."
  },
  {
    lesson: 11, type: "single",
    q: "What happens when NAT-T is enabled and a NAT device is detected along the VPN path?",
    options: [
      "The tunnel switches to transport mode",
      "IKE negotiation switches to UDP 4500 and ESP packets are encapsulated in UDP 4500",
      "ESP uses TCP 443",
      "The tunnel fails"
    ],
    answer: [1],
    explain: "ESP has problems crossing NAT devices because it has no port numbers. With NAT-T enabled on both ends and NAT detected, IKE switches to UDP port 4500 and ESP packets are encapsulated in UDP 4500. Setting NAT Traversal to Forced always uses UDP 4500, even without NAT."
  },
  {
    lesson: 11, type: "single",
    q: "Which DPD mode sends probes only when there is outbound traffic but no inbound traffic through the tunnel?",
    options: ["On Idle", "On Demand", "Disabled", "Periodic"],
    answer: [1],
    explain: "On Demand (the default) sends DPD probes when there is only outbound but no inbound traffic — a possible sign of failure. On Idle probes when no traffic is seen (resource-intensive with many tunnels). Disabled only replies to received probes. On Demand scales better than On Idle."
  },
  {
    lesson: 11, type: "multi",
    q: "Which two statements about IKEv1 main mode versus aggressive mode are true? (Choose two.)",
    options: [
      "Main mode is more secure because the pre-shared key hash is exchanged encrypted",
      "Aggressive mode completes negotiation in three packets instead of six",
      "Aggressive mode sends the peer ID in the last packet",
      "Main mode is required for dial-up tunnels with peer ID matching"
    ],
    answer: [0, 1],
    explain: "In main mode the PSK hash is exchanged encrypted (more secure); in aggressive mode it's unencrypted but negotiation takes only three packets versus six. Aggressive mode sends the peer ID in the FIRST packet, which lets FortiGate match multiple dial-up tunnels on the same IP by peer ID — not possible in main mode with PSK."
  },
  {
    lesson: 11, type: "single",
    q: "Which statement about Diffie-Hellman in phase 1 is true?",
    options: [
      "DH is optional in phase 1",
      "DH use in phase 1 is mandatory, and higher DH group numbers are more secure but take longer to compute",
      "DH only applies to IKEv2",
      "DH group numbers must be different on each peer"
    ],
    answer: [1],
    explain: "The DH algorithm is used during IKE SA negotiation; its use in phase 1 is mandatory and can't be disabled. You must select at least one DH group — higher group numbers are more secure but result in longer compute time."
  },
  {
    lesson: 11, type: "single",
    q: "What is XAuth (sometimes called phase 1.5)?",
    options: [
      "A replacement for pre-shared keys",
      "An extension that additionally forces remote users to authenticate with their credentials (username and password)",
      "The IKEv2 authentication protocol",
      "A NAT traversal mechanism"
    ],
    answer: [1],
    explain: "XAuth forces remote users to additionally authenticate with credentials on top of PSK or certificate authentication — stronger authentication. With Dialup User, FortiGate acts as the authentication server (PAP, CHAP, or Auto Server); as a client, FortiGate provides credentials to the remote peer."
  },
  {
    lesson: 11, type: "single",
    q: "What does Perfect Forward Secrecy (PFS) do in phase 2?",
    options: [
      "It caches the phase 1 keys for faster rekeying",
      "It uses DH to recalculate new secret keys each time phase 2 expires, so new keys are not derived from older keys",
      "It compresses the ESP payload",
      "It disables key expiration"
    ],
    answer: [1],
    explain: "With PFS enabled, each time phase 2 expires FortiGate uses DH to recalculate new secret keys. New keys are not derived from older ones, making it much harder for an attacker to crack the tunnel."
  },
  {
    lesson: 11, type: "single",
    q: "Traffic is accepted by a firewall policy but does not match any phase 2 selector. What happens?",
    options: [
      "The traffic passes unencrypted",
      "The traffic is dropped before entering the IPsec tunnel",
      "A new phase 2 selector is created automatically",
      "The traffic is routed through the default gateway"
    ],
    answer: [1],
    explain: "After being accepted by the firewall policy, traffic is dropped before entering the tunnel if it doesn't match any phase 2 selector. A common approach is one selector with local/remote addresses set to any and filtering with firewall policies. In point-to-point tunnels, selectors must match on both peers."
  },
  {
    lesson: 11, type: "single",
    q: "The phase 2 key lifetime thresholds differ between two peers. What happens?",
    options: [
      "The tunnel does not come up",
      "The peers agree on using the lowest threshold value offered between the two",
      "Each peer uses its own value, causing instability",
      "The higher value is used"
    ],
    answer: [1],
    explain: "Key lifetime thresholds do not have to match for the tunnel to come up: when they differ, the peers agree on the lowest threshold value offered. Lifetime can be time-based (Seconds, default), volume-based (Kilobytes), or Both."
  },
  {
    lesson: 11, type: "multi",
    q: "Which two are benefits of enabling Auto-negotiate on phase 2? (Choose two.)",
    options: [
      "FortiGate negotiates new SAs before expiry and starts using them right away, preventing traffic disruption",
      "The tunnel comes up and stays up automatically, even with no interesting traffic",
      "It disables DPD",
      "It reduces encryption overhead"
    ],
    answer: [0, 1],
    explain: "Auto-negotiate makes FortiGate negotiate new SAs before the current ones expire and use them immediately, avoiding drops during rekeying. It also brings the tunnel up and keeps it up automatically without interesting traffic — and implicitly enables Autokey Keep Alive."
  },
  {
    lesson: 11, type: "single",
    q: "Which statement about route-based versus policy-based IPsec VPNs is true?",
    options: [
      "Policy-based is recommended for new deployments",
      "Route-based VPNs add a virtual interface with the VPN name, letting you configure routing and policies like any other traffic",
      "Route-based VPNs cannot use dynamic routing",
      "Policy-based VPNs support GRE-over-IPsec"
    ],
    answer: [1],
    explain: "Policy-based is legacy, supported only for backward compatibility. Route-based VPNs automatically add a virtual interface named after the VPN, allowing standard routing/policy configuration, redundancy, L2TP/GRE-over-IPsec variations, and dynamic routing protocols."
  },
  {
    lesson: 11, type: "single",
    q: "With remote gateway set to Dialup User and add-route enabled, when is the static route for the remote network added to the routing table?",
    options: [
      "Immediately when the tunnel is configured",
      "After phase 2 comes up — with distance 15 — and it is removed if phase 2 goes down",
      "After phase 1 comes up",
      "Never; a dynamic routing protocol is mandatory"
    ],
    answer: [1],
    explain: "With Dialup User and add-route enabled, FortiGate automatically adds a static route (distance 15) for the network presented by the peer during phase 2 negotiation — added only after phase 2 is up and removed if it goes down. With Static IP/Dynamic DNS gateways you configure static routes manually using the tunnel virtual interface."
  },
  {
    lesson: 11, type: "single",
    q: "How many firewall policies do you usually configure for an IPsec VPN, and why?",
    options: [
      "One, since tunnels are bidirectional",
      "At least two — one incoming and one outgoing — because policies determine the direction of the traffic that initiates sessions",
      "None; IPsec bypasses policies",
      "Four, one per SA"
    ],
    answer: [1],
    explain: "At least one policy accepting tunnel traffic is required or the tunnel won't come up. Usually you configure two: an incoming policy for traffic initiated from the remote site and an outgoing policy for locally initiated traffic, using the virtual tunnel interface as incoming/outgoing interface."
  },
  {
    lesson: 11, type: "single",
    q: "In a partially redundant VPN deployment, which statement is true?",
    options: [
      "Both peers terminate their VPNs on different physical ports",
      "On one peer each VPN terminates on different physical ports, while on the other peer both VPNs terminate on the same port — so that peer is not fault tolerant",
      "Only one phase 1 is required",
      "DPD must be disabled"
    ],
    answer: [1],
    explain: "Partially redundant: one peer (usually the hub) terminates each VPN on a different physical port while the other terminates both on the same port (not fault tolerant). Fully redundant: both peers use different ports. Configure one phase 1 and phase 2 per path, enable DPD on both ends, and give primary routes lower distance/priority."
  },
  {
    lesson: 11, type: "single",
    q: "Which CLI command displays current IPsec SA information for all active tunnels?",
    options: [
      "`diagnose vpn tunnel list`",
      "`get router info routing-table all`",
      "`diagnose debug application ike -1`",
      "`execute vpn sa list`"
    ],
    answer: [0],
    explain: "diagnose vpn tunnel list displays current IPsec SA information for all active tunnels (add name <tunnel> for one tunnel). get vpn ipsec tunnel details shows counters and negotiated selectors/algorithms; diagnose vpn ike gateway list shows phase 1 details."
  },
  {
    lesson: 11, type: "single",
    q: "Why must you be careful with the `diagnose vpn ike gateway clear` command?",
    options: [
      "It deletes the VPN configuration",
      "Run without a phase 1 name, it clears all phase 1s of all VDOMs",
      "It reboots FortiGate",
      "It flushes the routing table"
    ],
    answer: [1],
    explain: "diagnose vpn ike gateway clear closes phase 1 negotiations and has a global effect: running it without specifying the phase 1 name clears all phase 1s of all VDOMs."
  },
  {
    lesson: 11, type: "single",
    q: "The IPsec tunnel is up but traffic is not passing through it. Which troubleshooting tool should you use?",
    options: [
      "IKE real-time debug",
      "The debug flow, to check for dropped packets, routing issues, or quick mode selector mismatches",
      "diagnose sys top",
      "Packet capture on FortiAnalyzer"
    ],
    answer: [1],
    explain: "If the tunnel doesn't come up, use the IKE real-time debug. If the tunnel is unstable, look for lost DPD packets (often an ISP problem). If the tunnel is up but traffic doesn't pass, use the debug flow — a peer may be dropping packets, routing incorrectly, or the packets don't match the quick mode selectors."
  }
);
