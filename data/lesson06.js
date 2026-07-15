/* Lesson 06 — Fortinet Single Sign-On (FSSO) */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 6, type: "single",
    q: "In an FSSO deployment, which device authenticates the users?",
    options: [
      "FortiGate",
      "The domain controller (directory service)",
      "The collector agent",
      "FortiAnalyzer"
    ],
    answer: [1],
    explain: "Because the domain controller authenticates users, FortiGate does not perform authentication. The FSSO agent sends FortiGate the username, IP address, and group list, and FortiGate maintains a local database of these mappings."
  },
  {
    lesson: 6, type: "single",
    q: "Which FSSO mode is considered the recommended mode?",
    options: [
      "Agentless polling mode",
      "DC agent mode",
      "Collector agent-based polling mode with NetAPI",
      "TS agent mode"
    ],
    answer: [1],
    explain: "DC agent mode is the recommended FSSO mode. It requires one DC agent installed on each Windows DC plus a collector agent that consolidates events and forwards them to FortiGate. It is more complex but more scalable."
  },
  {
    lesson: 6, type: "multi",
    q: "Which two are responsibilities of the FSSO collector agent in DC agent mode? (Choose two.)",
    options: [
      "Group verification and workstation checks",
      "Consolidating events from DC agents and updating FortiGate with login records",
      "Authenticating users against Active Directory",
      "Assigning IP addresses to workstations"
    ],
    answer: [0, 1],
    explain: "The collector agent — installed on a Windows server that is a domain member — consolidates events received from the DC agents and forwards them to FortiGate. It handles group verification, workstation checks, and FortiGate updates of login records."
  },
  {
    lesson: 6, type: "single",
    q: "Which default ports does the collector agent use to communicate with FortiGate and listen for DC agent updates?",
    options: [
      "TCP 8000 to FortiGate, UDP 8002 from DC agents",
      "UDP 8000 to FortiGate, TCP 8002 from DC agents",
      "TCP 445 to FortiGate, UDP 139 from DC agents",
      "TCP 636 to FortiGate, UDP 389 from DC agents"
    ],
    answer: [0],
    explain: "The collector agent communicates with FortiGate over TCP port 8000 (default) and listens on UDP port 8002 (default) for updates from DC agents. Both ports are customizable."
  },
  {
    lesson: 6, type: "single",
    q: "In Windows Event Log Polling mode, which protocol and port does the collector agent use to request event logs from the domain controllers?",
    options: ["WMI over TCP 135", "SMB over TCP 445", "LDAP over TCP 389", "RPC over TCP 8000"],
    answer: [1],
    explain: "In Windows Event Log Polling — the most commonly deployed polling mode — the collector agent uses SMB (TCP port 445) to periodically request event logs from the DCs."
  },
  {
    lesson: 6, type: "single",
    q: "Which collector agent polling method is fastest but can miss login events when the DC is under heavy load?",
    options: ["WMI", "WinSecLog", "NetAPI", "Event forwarding"],
    answer: [2],
    explain: "NetAPI polls temporary sessions created on the DC and calls NetSessionEnum. It's faster than WinSecLog and WMI, but sessions can be quickly created and purged from RAM before the agent polls, so it can miss login events under heavy load."
  },
  {
    lesson: 6, type: "multi",
    q: "Which two statements about agentless polling mode are true? (Choose two.)",
    options: [
      "FortiGate polls the DCs directly using SMB and watches event IDs 4768 and 4769",
      "It requires greater FortiGate system resources and does not scale as easily",
      "It supports workstation checks like the external collector agent",
      "It requires a DC agent on each domain controller"
    ],
    answer: [0, 1],
    explain: "In agentless polling mode, FortiGate acts as the collector, using SMB to read event viewer logs from the DCs (event IDs 4768 and 4769 only). Because FortiGate collects all data itself, it needs more resources, scales less easily, and lacks extra features such as workstation checks."
  },
  {
    lesson: 6, type: "single",
    q: "Why does FSSO require a DNS server in the AD network?",
    options: [
      "To resolve FortiGuard servers",
      "Because Windows login events contain the workstation name but not its IP address, so the collector agent must resolve the name",
      "To authenticate LDAP binds",
      "To synchronize clocks"
    ],
    answer: [1],
    explain: "Microsoft Windows login events include the workstation name and username but not the workstation IP address. The collector agent queries DNS to resolve the workstation IP, so DNS records must be updated immediately when IPs change."
  },
  {
    lesson: 6, type: "single",
    q: "By default, how does the FSSO collector agent verify whether a user is still logged in on a remote workstation?",
    options: ["ICMP ping", "WMI", "SNMP", "Kerberos ticket renewal"],
    answer: [1],
    explain: "Since no event log is generated on logout, the collector agent polls each workstation. By default, all currently supported FSSO collector agent versions use WMI to verify whether a user is still logged in."
  },
  {
    lesson: 6, type: "single",
    q: "When configuring FSSO on FortiGate in Local mode (group filters created on FortiGate via LDAP), what must be true about the collector agent?",
    options: [
      "It must be set to Standard mode",
      "It must be set to Advanced mode, otherwise it does not recognize the group filter sent by FortiGate",
      "It must be uninstalled",
      "It must run on the domain controller"
    ],
    answer: [1],
    explain: "If you set FortiGate to Local mode, you must set the collector agent to Advanced mode; otherwise the collector agent does not recognize the group filter sent by FortiGate and does not pass down any user logins."
  },
  {
    lesson: 6, type: "single",
    q: "Which statement about FSSO agent versions is true?",
    options: [
      "The FSSO version must exactly match the FortiGate firmware version",
      "You need to match the DC agent version to the collector agent version, not to the FortiGate firmware",
      "The collector agent version doesn't matter",
      "Only .msi versions are supported"
    ],
    answer: [1],
    explain: "You do not need to match the FSSO version to the exact FortiGate firmware — use the latest collector agent for your major release. However, you must match the DC agent version to the collector agent version."
  },
  {
    lesson: 6, type: "single",
    q: "Why is it good practice to add network service accounts to the collector agent's Ignore User List?",
    options: [
      "They consume FortiToken licenses",
      "Service accounts tend to overwrite user login events and cause incorrect identity-based policy matching",
      "They slow down LDAP queries",
      "They cannot authenticate"
    ],
    answer: [1],
    explain: "Login events matching the Ignore User List are discarded and not reported to FortiGate. Service accounts (centrally managed antivirus, scheduled backups) tend to overwrite user login events, which can cause FortiGate to apply incorrect policies and profiles."
  },
  {
    lesson: 6, type: "single",
    q: "Which FSSO collector agent timer ages out entries with unverified status?",
    options: [
      "Workstation verify interval",
      "Dead entry timeout interval",
      "IP address change verify interval",
      "Cache user group lookup result"
    ],
    answer: [1],
    explain: "The dead entry timeout interval applies only to unverified entries: when the timer expires, the login is removed from the collector. Note that FortiGate treats OK and unverified entries the same — both are valid."
  },
  {
    lesson: 6, type: "single",
    q: "Which timer is especially important in DHCP environments to prevent users from being locked out?",
    options: [
      "Dead entry timeout interval",
      "IP address change verify interval",
      "Cache user group lookup result",
      "Workstation verify interval"
    ],
    answer: [1],
    explain: "The IP address change verify interval checks the IP addresses of logged-in users and updates FortiGate when a user's IP changes — critical in DHCP or dynamic environments. It relies on the domain DNS server being accurate."
  },
  {
    lesson: 6, type: "multi",
    q: "Which two statements about FSSO Advanced AD access mode are true? (Choose two.)",
    options: [
      "It uses the LDAP naming convention: CN=User, OU=Name, DC=Domain",
      "It supports nested/inherited groups and applying policy authentication to individual users, groups, and OUs",
      "It uses the Windows NetBIOS convention: Domain\\groups",
      "It only supports filtering by user group"
    ],
    answer: [0, 1],
    explain: "Advanced mode uses the LDAP convention (CN=User,OU=Name,DC=Domain), supports nested groups, and allows firewall authentication for individual users, groups, and OUs. Standard mode uses the NetBIOS convention (Domain\\groups) and only supports groups. If you switch modes, you must recreate the group filters."
  },
  {
    lesson: 6, type: "single",
    q: "When only passive authentication is used, what happens to users who do not belong to any FSSO group?",
    options: [
      "They are blocked completely",
      "They are automatically included in the SSO_Guest_Users group",
      "They are prompted for credentials",
      "They are added to the super_admin group"
    ],
    answer: [1],
    explain: "All FortiGate configurations include the SSO_Guest_Users group. With passive authentication only, users not in any FSSO group are automatically included in this guest group, letting administrators grant guests limited access. SSO_Guest_Users and active authentication are mutually exclusive."
  },
  {
    lesson: 6, type: "single",
    q: "In a Citrix/terminal-services environment where multiple users share the same IP address, what does the TS agent report to identify each user?",
    options: [
      "The user's MAC address",
      "The user, IP address, and the source port range assigned to that user",
      "A unique VLAN per user",
      "The Kerberos ticket ID"
    ],
    answer: [1],
    explain: "When multiple users share the same IP, the TS agent reports the user, IP address, and the source port range assigned to that user to the collector agent. The TS agent cannot forward logs directly to FortiGate — a collector must gather them; this does not work with FortiGate polling."
  },
  {
    lesson: 6, type: "single",
    q: "Which CLI command displays the list of FSSO users currently logged in?",
    options: [
      "`diagnose debug authd fsso list`",
      "`get user fsso status`",
      "`execute fsso list`",
      "`diagnose fsso show users`"
    ],
    answer: [0],
    explain: "diagnose debug authd fsso list shows each FSSO user's name, group, IP address, and workstation. Use diagnose debug authd fsso server-status to check communication between FortiGate and each collector agent, and execute fsso refresh to manually refresh user group information."
  },
  {
    lesson: 6, type: "single",
    q: "In agentless polling mode troubleshooting, the `read log offset` is incrementing but no login events appear. What should you check?",
    options: [
      "That reliable logging is enabled",
      "That the group filter is correct and the DC is creating the correct event IDs",
      "That the DC agent is installed",
      "That port 8002 is open"
    ],
    answer: [1],
    explain: "If the read log offset in diagnose debug fsso-polling detail is incrementing, FortiGate is connecting and reading DC logs. If no login events arrive, check that the group filter is correct and the domain controller is creating the correct event IDs. The fssod daemon handles polling mode."
  },
  {
    lesson: 6, type: "single",
    q: "Why should you never set the workstation verify interval to 0?",
    options: [
      "It causes excessive WMI traffic",
      "It prevents the collector agent from deleting stale entries, which can be dangerous when FSSO and non-FSSO users share the same DHCP pool",
      "It disables login event collection",
      "It locks all user accounts"
    ],
    answer: [1],
    explain: "Setting the workstation verify interval to 0 prevents the collector agent from deleting stale entries — they can only be removed by a new event overwriting them. This is especially dangerous where FSSO and non-FSSO users share the same DHCP pool."
  },
  {
    lesson: 6, type: "single",
    q: "What is the recommended minimum guaranteed bandwidth for FSSO traffic to each domain controller?",
    options: ["8 Kbps", "64 Kbps", "1 Mbps", "10 Mbps"],
    answer: [1],
    explain: "Configure traffic shaping to guarantee a minimum of 64 Kbps for each domain controller. With insufficient bandwidth, some FSSO information might not reach FortiGate."
  },
  {
    lesson: 6, type: "single",
    q: "What is the default log level of the FSSO collector agent?",
    options: ["Debug", "Information", "Warning", "Error"],
    answer: [2],
    explain: "Warning is the default collector agent log level and provides information about failures. Information is recommended for most troubleshooting; Debug is the most detailed. The default log file size limit is 10 MB."
  }
);
