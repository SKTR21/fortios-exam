/* Lesson 13 — High Availability */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 13, type: "single",
    q: "Which protocol does FortiGate HA use to discover members, elect the primary, synchronize data, and monitor member health?",
    options: ["VRRP", "FGCP", "HSRP", "FGSP"],
    answer: [1],
    explain: "FortiGate HA uses FGCP (FortiGate Clustering Protocol) to discover members, elect the primary FortiGate, synchronize data among members, and monitor their health."
  },
  {
    lesson: 13, type: "single",
    q: "What is the main difference between active-active and active-passive HA modes?",
    options: [
      "Active-active does not synchronize sessions",
      "In active-active mode, all cluster members can process traffic — the primary can distribute supported sessions to secondaries",
      "Active-passive supports more members",
      "Active-active does not need heartbeat interfaces"
    ],
    answer: [1],
    explain: "In active-passive, only the primary processes traffic while secondaries monitor in standby. In active-active, the primary can distribute supported sessions to the secondary devices so all members process traffic; if a secondary fails, the primary reassigns its sessions."
  },
  {
    lesson: 13, type: "multi",
    q: "Which two requirements must members meet to form an HA cluster? (Choose two.)",
    options: [
      "Same hardware/VM model and firmware version",
      "Same hard drive configuration (number and size of drives/partitions)",
      "Same host name",
      "Same HA priority"
    ],
    answer: [0, 1],
    explain: "Cluster members must have the same model, firmware version, licensing, hard drive configuration, and operating mode of the management VDOM. HA settings must share group ID, group name, password, and heartbeat interface settings. Host name and priority are device-specific."
  },
  {
    lesson: 13, type: "single",
    q: "What happens if the licensing level differs between HA cluster members?",
    options: [
      "The cluster cannot form",
      "The cluster resolves to use the lowest licensing level among all members",
      "Each member keeps its own licensed features",
      "The primary shares its license with secondaries"
    ],
    answer: [1],
    explain: "If licensing isn't the same, the cluster uses the lowest licensing level among all members. For example, if only one member has FortiGuard Web Filtering, none of the members will support it once the cluster forms."
  },
  {
    lesson: 13, type: "single",
    q: "With HA override disabled (the default), what is the FIRST criterion evaluated in the primary election?",
    options: [
      "Highest device priority",
      "Most available monitored interfaces (status up)",
      "Highest HA uptime",
      "Highest serial number"
    ],
    answer: [1],
    explain: "With override disabled, the order is: 1) most monitored interfaces up, 2) highest HA uptime (by at least five minutes), 3) highest priority, 4) highest serial number. The election stops at the first criterion that selects a primary."
  },
  {
    lesson: 13, type: "single",
    q: "With HA override disabled, how can you manually force a failover to a secondary device?",
    options: [
      "Run `diagnose sys ha reset-uptime` on the primary to reset its HA uptime to 0",
      "Reboot the whole cluster",
      "Change the group ID",
      "Disable the heartbeat interface"
    ],
    answer: [0],
    explain: "Since HA uptime has precedence over priority when override is disabled, resetting the primary's HA uptime with diagnose sys ha reset-uptime triggers the failover. Note this resets the HA uptime, not the system uptime; HA uptime also resets when a monitored interface fails or the member reboots."
  },
  {
    lesson: 13, type: "multi",
    q: "Which two statements about the HA override setting are true? (Choose two.)",
    options: [
      "With override enabled, priority is considered before HA uptime, so you can designate a preferred primary",
      "With override enabled, a failover is also triggered when the failed primary becomes available again",
      "Override and priority settings are synchronized across members",
      "Override changes the heartbeat interval"
    ],
    answer: [0, 1],
    explain: "With override enabled, priority is evaluated before HA uptime, letting you designate the preferred primary. The disadvantage: when the original primary comes back, it takes back its role, causing another failover. The override and device priority values are NOT synchronized — configure them on each member."
  },
  {
    lesson: 13, type: "multi",
    q: "Which two settings are NOT synchronized between HA cluster members? (Choose two.)",
    options: [
      "FortiGate host name and HA device priority",
      "HA reserved management interface configuration",
      "Firewall policies",
      "FortiGuard definitions"
    ],
    answer: [0, 1],
    explain: "Non-synchronized settings include: reserved HA management interface settings and its default route, in-band HA management interface, HA override, device priority, virtual cluster priority, host name, ping server priority, licenses (except FortiToken), cache, and GUI dashboard widgets."
  },
  {
    lesson: 13, type: "single",
    q: "After the initial synchronization, an administrator creates a firewall address object on the cluster. What does the primary send to the other members?",
    options: [
      "Its complete configuration",
      "Only the new object, using incremental synchronization over the heartbeat link",
      "A configuration checksum only",
      "Nothing until the next reboot"
    ],
    answer: [1],
    explain: "HA uses both incremental and complete synchronization. After the initial sync, configuration changes are sent incrementally over the HA heartbeat link — only the change (e.g. the new address object) is sent, not the complete configuration."
  },
  {
    lesson: 13, type: "single",
    q: "How often does the cluster verify that all devices are synchronized, and what happens when a secondary stays out of sync?",
    options: [
      "Every 5 seconds; the device reboots",
      "Every 60 seconds; an out-of-sync secondary is checked every 15 seconds and after five consecutive mismatches a complete resynchronization is performed",
      "Every hour; a warning is logged",
      "Every 15 minutes; the secondary is removed from the cluster"
    ],
    answer: [1],
    explain: "By default the cluster checks every 60 seconds. If a secondary is out of sync, its checksum is checked every 15 seconds; if it mismatches for five consecutive checks, FortiGate performs a complete resynchronization of that secondary."
  },
  {
    lesson: 13, type: "single",
    q: "What triggers a device failover in an HA cluster?",
    options: [
      "The secondary devices stop receiving hello packets from the primary",
      "A monitored interface goes down",
      "Memory usage exceeds a threshold",
      "The link health monitor penalty reaches the threshold"
    ],
    answer: [0],
    explain: "A device failover occurs when secondaries stop receiving hello packets from the primary. A link failover occurs when a monitored interface on the primary goes down. Remote link failover uses link health monitors against beacon servers; memory-based and SSD failovers are additional options."
  },
  {
    lesson: 13, type: "single",
    q: "Which sessions CANNOT be picked up by the new primary after a failover, even with session pickup enabled?",
    options: [
      "Long-lived TCP sessions",
      "Sessions that terminate at the FortiGate itself, such as SSL VPN and proxy sessions",
      "UDP sessions",
      "ICMP sessions"
    ],
    answer: [1],
    explain: "Session pickup lets active sessions continue seamlessly through the new primary. However, sessions that terminate at FortiGate itself (e.g. SSL VPN, proxy sessions) cannot be handed off and must be restarted on the new primary."
  },
  {
    lesson: 13, type: "multi",
    q: "Which two statements about virtual MAC addresses in HA are true? (Choose two.)",
    options: [
      "The virtual MAC is derived from the HA group ID, virtual cluster ID, and interface index",
      "Upon failover, the new primary adopts the same virtual MACs and broadcasts gratuitous ARP packets",
      "The reserved HA management interface also uses a virtual MAC",
      "Virtual MACs are randomly generated at each failover"
    ],
    answer: [0, 1],
    explain: "Virtual MAC addresses are created from the HA group ID, virtual cluster ID (if enabled), and interface index — so two clusters with the same group ID in one broadcast domain can conflict (use different group IDs). On failover, the new primary adopts the same virtual MACs and sends gratuitous ARPs. The reserved HA management interface keeps its original MAC."
  },
  {
    lesson: 13, type: "single",
    q: "Which command is usually the first step when troubleshooting HA and shows cluster status, mode, election events, sync status, and usage statistics?",
    options: [
      "`get system ha status`",
      "`diagnose sys ha dump-by group`",
      "`get system status`",
      "`diagnose hardware deviceinfo nic`"
    ],
    answer: [0],
    explain: "get system ha status displays comprehensive HA information: cluster status, model, HA mode, cluster uptime, latest primary election events and reasons, configuration sync status, per-member usage statistics, heartbeat/monitored interfaces, and member roles."
  },
  {
    lesson: 13, type: "single",
    q: "The checksums of the members differ but their configurations seem identical. What should you try?",
    options: [
      "Reboot both members",
      "Run `diagnose sys ha checksum recalculate`",
      "Remove and re-add the secondary",
      "Reset the HA password"
    ],
    answer: [1],
    explain: "In some cases the configuration is in sync even though the checksums differ. Run diagnose sys ha checksum recalculate to recalculate the HA checksums. Checksums are computed per scope: global, root (per VDOM), and all."
  },
  {
    lesson: 13, type: "single",
    q: "How can you access the CLI of a secondary member through the primary FortiGate?",
    options: [
      "`execute ha manage <member ID> <username>`",
      "`execute ssh secondary`",
      "`diagnose sys ha console`",
      "`connect ha member`"
    ],
    answer: [0],
    explain: "Connect to the primary via SSH and run execute ha manage with the secondary's member ID and an administrator username; you'll be prompted for the password. Type exit to return to the primary's CLI."
  },
  {
    lesson: 13, type: "single",
    q: "Which option provides out-of-band direct management access to each HA member with its own routing table separation?",
    options: [
      "In-band HA management interface",
      "The reserved HA management interface",
      "The virtual cluster IP",
      "The heartbeat interface"
    ],
    answer: [1],
    explain: "The reserved HA management interface is the out-of-band option: up to four dedicated management interfaces with unique per-member addresses. Its routing information is kept in a separate routing table, segmenting data and management traffic. In-band HA management assigns a unique management IP on a user-traffic interface instead. Neither configuration is synchronized."
  },
  {
    lesson: 13, type: "single",
    q: "Why is it a best practice to configure at least two heartbeat interfaces?",
    options: [
      "To double the synchronization speed",
      "For redundancy — if one heartbeat link fails, the cluster uses the next one based on priority and position in the list",
      "Because FGCP requires exactly two",
      "To separate IPv4 and IPv6 heartbeats"
    ],
    answer: [1],
    explain: "Configure at least two heartbeat interfaces for redundancy: if one heartbeat link fails, the cluster uses the next one, as indicated by priority and position in the heartbeat interface list. Place heartbeat interfaces in the same broadcast domain or connect them directly for two-member clusters."
  },
  {
    lesson: 13, type: "single",
    q: "Once a cluster is in sync, where is it recommended to make configuration changes, and why?",
    options: [
      "On any member, because changes never conflict",
      "On the primary device, to prevent loss of changes if there are synchronization issues between members",
      "Only on the secondary, to avoid downtime",
      "Via FortiManager only"
    ],
    answer: [1],
    explain: "With a synced cluster, changes made on any member are propagated to the others. However, it is recommended to make changes on the primary device to prevent losing configuration changes if synchronization issues arise between members."
  }
);
