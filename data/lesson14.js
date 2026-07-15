/* Lesson 14 — Diagnostics and Troubleshooting */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 14, type: "single",
    q: "What is the first thing you should attach when creating a ticket with Fortinet Technical Support?",
    options: [
      "A full configuration backup",
      "A network diagram",
      "The crash log",
      "The license certificate"
    ],
    answer: [1],
    explain: "During troubleshooting, a network diagram is essential — it should be the first thing you attach to a support ticket. Diagrams can be physical (cables, ports, devices) and logical (VLANs, IP subnets, routers, at OSI layer 3)."
  },
  {
    lesson: 14, type: "single",
    q: "Which CLI command shows general information such as model, serial number, firmware version, FortiGuard license status, and system time?",
    options: [
      "`get system performance status`",
      "`get system status`",
      "`diagnose sys top`",
      "`get hardware status`"
    ],
    answer: [1],
    explain: "get system status provides general-purpose information: model, serial number, firmware version, host name, FortiGuard license status, system time, and versions of the FortiGuard antivirus/IPS/IP reputation databases."
  },
  {
    lesson: 14, type: "single",
    q: "Why does location matter when running ping and traceroute during troubleshooting?",
    options: [
      "ICMP behaves differently on each OS",
      "Tests are accurate only if you use the same path as the traffic being troubleshot — test from the endpoint to test the path through FortiGate",
      "FortiGate blocks ICMP from endpoints",
      "traceroute only works from FortiGate"
    ],
    answer: [1],
    explain: "Tests are only accurate over the same path as the affected traffic. Use execute ping / execute traceroute from FortiGate to test from FortiGate (e.g., to FortiGuard), but also test from the endpoint to test the path through FortiGate. Because of NAT and routing, you may need to change the ping source IP."
  },
  {
    lesson: 14, type: "single",
    q: "In the sniffer command, which verbosity level prints the header of packets with the interface name?",
    options: ["1", "3", "4", "6"],
    answer: [2],
    explain: "Verbosity levels: 1=header only; 2=header+IP data; 3=header+Ethernet data; 4=header with interface name; 5=header+IP data with interface name; 6=header+Ethernet data with interface name."
  },
  {
    lesson: 14, type: "single",
    q: "Which syntax do sniffer filters use?",
    options: [
      "Regular expressions",
      "Berkeley Packet Filter (BPF) syntax",
      "Cisco ACL syntax",
      "Wireshark display filter syntax"
    ],
    answer: [1],
    explain: "The sniffer filter uses Berkeley Packet Filter (BPF) syntax. The sniffer can capture on physical or virtual interfaces, or on all interfaces simultaneously using the keyword any."
  },
  {
    lesson: 14, type: "single",
    q: "After stopping the sniffer with Ctrl+C you see dropped packets. What does this mean?",
    options: [
      "FortiGate blocked those packets",
      "Not all traffic matching the filter could be captured — use a stricter filter and capture again",
      "The interface is faulty",
      "The kernel dropped the sessions"
    ],
    answer: [1],
    explain: "Dropped packets in the sniffer summary mean the capture couldn't keep up with all traffic matching the filter — you might need to capture again with a stricter filter."
  },
  {
    lesson: 14, type: "single",
    q: "FortiGate is dropping packets. Which tool shows step-by-step how the CPU is handling each packet, including the drop reason?",
    options: [
      "The packet sniffer",
      "The debug flow",
      "diagnose sys top",
      "The event log"
    ],
    answer: [1],
    explain: "A sniffer shows the packets but not why they are dropped. The debug flow shows step-by-step how the CPU handles each packet: session creation, route, matching policy ID, NAT applied — and the reason when a packet is dropped. Steps: define a filter, enable debug output, start the trace, stop it."
  },
  {
    lesson: 14, type: "multi",
    q: "Which two operations can the content processor (CP) offload from the FortiGate CPU? (Choose two.)",
    options: [
      "Pattern matching for flow-based UTM inspection with the IPS engine",
      "SSL/TLS decryption and encryption for deep SSL inspection",
      "DHCP address assignment",
      "Log storage compression"
    ],
    answer: [0, 1],
    explain: "The CP acts like a coprocessor, offloading pattern matching for flow-based UTM inspection, SSL/TLS encryption/decryption for deep inspection, and IPsec crypto for supported algorithms. The NP handles initial checks (ACL, HPE, IP integrity), session offload after the key is installed, and IPsec crypto. On virtual FortiGates, the CPU handles everything."
  },
  {
    lesson: 14, type: "single",
    q: "In `diagnose sys top`, how do you sort processes by highest CPU usage?",
    options: ["Press Shift+M", "Press Shift+P", "Press Ctrl+C", "Type sort cpu"],
    answer: [1],
    explain: "Shift+P sorts by highest CPU usage; Shift+M sorts by highest RAM usage. Common processes include ipsengine, scanunitd, fgfmd (FortiGuard/FortiManager), forticron (scheduling), and management processes like miglogd, newcli, sshd, httpsd."
  },
  {
    lesson: 14, type: "single",
    q: "Which threshold causes FortiGate to ENTER memory conserve mode?",
    options: [
      "When memory usage exceeds the red threshold",
      "When memory usage exceeds the green threshold",
      "When memory usage exceeds 50%",
      "When CPU exceeds the extreme threshold"
    ],
    answer: [0],
    explain: "FortiGate enters conserve mode when memory usage goes above the red threshold. Above the extreme threshold, all new sessions are dropped. FortiGate exits conserve mode when usage falls below the green threshold."
  },
  {
    lesson: 14, type: "multi",
    q: "Which two actions does FortiGate take while in memory conserve mode? (Choose two.)",
    options: [
      "It does not accept configuration changes",
      "It does not run any quarantine action, including forwarding files to FortiSandbox",
      "It reboots automatically",
      "It disables all firewall policies"
    ],
    answer: [0, 1],
    explain: "In conserve mode, FortiGate does not accept configuration changes (they might increase memory usage) and does not run quarantine actions, including forwarding suspicious files to FortiSandbox. The IPS fail-open setting controls IPS behavior when its socket buffer is full."
  },
  {
    lesson: 14, type: "single",
    q: "What is the default value of the `av-failopen` setting, and what does it do in conserve mode?",
    options: [
      "off — new sessions with content scanning are dropped",
      "pass — new sessions pass without inspection until FortiGate exits conserve mode",
      "one-shot — sessions bypass antivirus even after conserve mode ends",
      "drop-all — all sessions are dropped"
    ],
    answer: [1],
    explain: "av-failopen defaults to pass: new sessions pass uninspected until FortiGate leaves conserve mode. off blocks new content-scanning sessions; one-shot keeps bypassing antivirus even after conserve mode ends until the setting is changed or the unit restarts. Above the extreme threshold, new sessions are always dropped."
  },
  {
    lesson: 14, type: "single",
    q: "Which command identifies whether FortiGate is currently in memory conserve mode?",
    options: [
      "`diagnose hardware sysinfo conserve`",
      "`get system conserve status`",
      "`diagnose sys memory list`",
      "`get system performance top`"
    ],
    answer: [0],
    explain: "diagnose hardware sysinfo conserve identifies if a FortiGate device is currently in memory conserve mode."
  },
  {
    lesson: 14, type: "single",
    q: "Which statement about the IPS fail-open setting and NTurbo is true?",
    options: [
      "NTurbo makes fail-open faster",
      "NTurbo doesn't support fail-open — sessions that would be accelerated with NTurbo are dropped even if fail-open is enabled",
      "Fail-open requires NTurbo",
      "NTurbo disables the IPS engine"
    ],
    answer: [1],
    explain: "The IPS fail-open setting kicks in whenever IPS fails (high CPU or conserve mode), letting packets pass uninspected if enabled. However, NTurbo doesn't support fail-open: if triggered, new sessions that would typically be accelerated with NTurbo are dropped even with fail-open enabled."
  },
  {
    lesson: 14, type: "single",
    q: "What information does the debug flow show for the first packet (SYN) of a new TCP session?",
    options: [
      "Only the packet payload",
      "Packet arrival details, session creation with session ID, the route to the destination, the matching policy ID, and how SNAT is applied",
      "The full SSL certificate chain",
      "The FortiGuard category of the destination"
    ],
    answer: [1],
    explain: "For the SYN packet, the debug flow shows the arrival (src/dst IPs, ports, incoming interface), session creation with its ID, the route (next hop and outgoing interface), the ID of the matching policy, and the SNAT applied. For reply packets it shows the existing session ID and DNAT."
  },
  {
    lesson: 14, type: "single",
    q: "Which GUI tools let you capture packets and view debug flow output in real time, with export to pcap or CSV?",
    options: [
      "Packet Capture and Debug Flow tools",
      "FortiView and Security Rating",
      "Interface widget and Route monitor",
      "Log Viewer and System Events"
    ],
    answer: [0],
    explain: "The GUI Packet Capture tool shows captures in real time with basic filters (host, port, protocol) and exports pcap files. The Debug Flow tool shows the flow in real time with Basic or Advanced filters, and exports the packet trace as a CSV file."
  }
);
