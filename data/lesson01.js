/* Lesson 01 — System and Network Settings */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 1, type: "single",
    q: "What is the default operation mode of FortiGate?",
    options: ["Transparent mode", "NAT mode", "Sniffer mode", "Bridge mode"],
    answer: [1],
    explain: "NAT mode is the default operation mode. In NAT mode, FortiGate routes packets based on layer 3, like a router, and every interface that handles traffic must have an IP address."
  },
  {
    lesson: 1, type: "single",
    q: "In transparent mode, how does FortiGate forward packets?",
    options: [
      "Based on the destination IP address, like a router (layer 3)",
      "Based on the destination MAC address, like a switch (layer 2)",
      "Based on firewall policy IDs only",
      "Based on the source IP address and routing tables"
    ],
    answer: [1],
    explain: "In transparent mode, FortiGate forwards packets at layer 2, like a switch. Its interfaces have no IP addresses and the egress interface is identified by destination MAC address. The device still has a management IP address."
  },
  {
    lesson: 1, type: "single",
    q: "What is the default URL to access the FortiGate GUI on entry-level models out of the box?",
    options: ["https://192.168.0.1", "https://10.0.1.99", "https://192.168.1.99", "https://172.16.1.1"],
    answer: [2],
    explain: "To access the GUI on FortiGate or FortiWiFi out of the box, you open a web browser and visit https://192.168.1.99. The default login is public knowledge, so you must set a complex password immediately."
  },
  {
    lesson: 1, type: "multi",
    q: "Which two statements about FortiGate interface roles are true? (Choose two.)",
    options: [
      "Settings that do not apply to the current role are hidden on the GUI",
      "All settings remain available on the CLI regardless of the role",
      "The WAN role enables the DHCP server option by default",
      "Roles restrict which firewall policies can use the interface"
    ],
    answer: [0, 1],
    explain: "Interface roles hide non-applicable settings on the GUI to prevent accidental misconfiguration (for example, WAN role hides DHCP server and device detection). All settings are always available on the CLI. To see every option on the GUI, set the role to Undefined."
  },
  {
    lesson: 1, type: "single",
    q: "An administrator sets the interface role to Undefined. What is the effect?",
    options: [
      "The interface is disabled until a role is assigned",
      "All configuration options are displayed on the GUI",
      "The interface can no longer be used in firewall policies",
      "Administrative access is blocked on that interface"
    ],
    answer: [1],
    explain: "If you need an option that is hidden by the current role, you can switch the role to Undefined, which displays all options on the GUI."
  },
  {
    lesson: 1, type: "single",
    q: "Why must you configure a default route on FortiGate before integrating it into the network (when using static addressing)?",
    options: [
      "Because firewall policies cannot be created without it",
      "Because FortiGate cannot respond to packets outside directly attached subnets and may fail to reach FortiGuard",
      "Because the DHCP server requires it to assign addresses",
      "Because transparent mode requires a default gateway"
    ],
    answer: [1],
    explain: "Without a default route (0.0.0.0/0), FortiGate cannot respond to packets outside the subnets directly attached to its interfaces, likely cannot connect to FortiGuard for updates, and may fail to route traffic correctly."
  },
  {
    lesson: 1, type: "single",
    q: "Which administrator profile is used by the built-in `admin` account and cannot be changed?",
    options: ["prof_admin", "super_admin", "root_admin", "auditor_access"],
    answer: [1],
    explain: "By default there is a special profile named super_admin, used by the account named admin. It cannot be changed and provides full access to everything, similar to a root superuser account."
  },
  {
    lesson: 1, type: "single",
    q: "What is the purpose of trusted hosts in an administrator account?",
    options: [
      "To define which hosts the administrator can manage",
      "To restrict the source IP addresses from which the administrator can log in",
      "To allow the administrator to bypass two-factor authentication",
      "To define which interfaces accept administrative traffic"
    ],
    answer: [1],
    explain: "Trusted hosts define the hosts or subnets that are trusted sources from which to log in. If the administrator attempts to log in from any other IP address, authentication fails. If trusted hosts are configured on all administrators, login attempts from non-trusted IPs will not even get the login page."
  },
  {
    lesson: 1, type: "single",
    q: "An administrator configures trusted hosts, but there is a NAT device between the admin PC and FortiGate. What can happen?",
    options: [
      "Nothing, NAT has no effect on trusted hosts",
      "The administrator may be unable to log in because the source IP is translated to a different address",
      "FortiGate automatically detects the pre-NAT address",
      "The trusted host entry is automatically updated"
    ],
    answer: [1],
    explain: "Be aware of any NAT that occurs between the specified device and FortiGate: if the admin's IP is NATed to another address before reaching FortiGate, the trusted host check will block the login, defeating its purpose."
  },
  {
    lesson: 1, type: "single",
    q: "What is the default idle timeout for administrative sessions on FortiGate?",
    options: ["1 minute", "5 minutes", "15 minutes", "30 minutes"],
    answer: [1],
    explain: "The Idle timeout setting specifies the number of minutes before an inactive administrator session times out; the default is 5 minutes. A shorter idle timeout is more secure. It can be overridden per administrator profile with Override Idle Timeout."
  },
  {
    lesson: 1, type: "multi",
    q: "Which two statements about administrative access to FortiGate interfaces are true? (Choose two.)",
    options: [
      "Administrative access protocols are enabled or disabled per interface",
      "Enabling PING on an internet-facing interface could expose FortiGate to a DoS attack",
      "HTTP access is visible on the GUI by default",
      "IPv4 and IPv6 administrative access share the same settings"
    ],
    answer: [0, 1],
    explain: "Management protocols (HTTPS, HTTP, PING, SSH) are configured per interface — disable them where admins do not connect. PING on an external interface could expose FortiGate to DoS attacks. HTTP is not visible on the GUI by default, and IPv4/IPv6 protocols are configured separately."
  },
  {
    lesson: 1, type: "single",
    q: "Which protocol does FortiGate use specifically for managing FortiAP, FortiSwitch, and FortiExtender devices?",
    options: ["FortiTelemetry", "CAPWAP", "FMG-Access", "RADIUS accounting"],
    answer: [1],
    explain: "CAPWAP is used for FortiAP, FortiSwitch, and FortiExtender when they are managed by FortiGate. FortiTelemetry is for FortiClient and the Security Fabric, FMG-Access for FortiManager, and RADIUS accounting for listening to RADIUS accounting packets for SSO."
  },
  {
    lesson: 1, type: "multi",
    q: "Which two statements about FortiGuard updates and queries are true? (Choose two.)",
    options: [
      "Packages such as antivirus and IPS are downloaded using TCP for reliable transport",
      "Queries (web filtering, spam) are real-time and use UDP or HTTPS for speed",
      "Packages are downloaded every few seconds",
      "Queries keep working even without internet connectivity"
    ],
    answer: [0, 1],
    explain: "Packages (antivirus, IPS) are downloaded — in many cases once a day — using TCP for reliable transport, and keep working offline. Queries are real-time (FortiGate asks the FDN every time it scans), use UDP or HTTPS designed for speed not fault tolerance, and require a reliable internet connection."
  },
  {
    lesson: 1, type: "single",
    q: "When using FortiGuard servers for DNS, which protocol does FortiOS use by default to secure DNS traffic?",
    options: ["DNSSEC", "DNS over HTTPS (DoH)", "DNS over TLS (DoT)", "Plain UDP port 53"],
    answer: [2],
    explain: "When using FortiGuard servers for DNS, FortiOS uses DNS over TLS (DoT) by default to secure the DNS traffic."
  },
  {
    lesson: 1, type: "single",
    q: "Which specialized FortiGate hardware components handle cryptography and packet forwarding more efficiently than a general-purpose CPU?",
    options: [
      "vCPUs",
      "Content processors (CP) and network processors (NP)",
      "TPM modules",
      "GPU accelerators"
    ],
    answer: [1],
    explain: "Most FortiGate models have specialized ASIC circuits: content processors (CP) and network processors (NP) handle cryptography and packet forwarding more efficiently. Collectively they are known as secure processing units (SPU)."
  },
  {
    lesson: 1, type: "single",
    q: "What happens when you assign the LAN or WAN role to interfaces and there is an upstream FortiGate in the network?",
    options: [
      "FortiGate uses LLDP to detect the upstream FortiGate and prompts you to join the Security Fabric",
      "FortiGate automatically creates an IPsec tunnel to the upstream device",
      "The upstream FortiGate takes over management of the local device",
      "Nothing happens until you enable CAPWAP"
    ],
    answer: [0],
    explain: "With LAN or WAN roles assigned, FortiGate uses the Link Layer Discovery Protocol (LLDP) to detect an upstream FortiGate. If one is discovered, you are prompted to configure it to join the Security Fabric."
  },
  {
    lesson: 1, type: "single",
    q: "Why does FortiGate query FortiGuard in real time for web filtering instead of downloading the full database?",
    options: [
      "Because the database is small and rarely changes",
      "Because of the size of the database and the frequency of changes to it",
      "Because real-time queries work without internet access",
      "Because TCP downloads are not supported"
    ],
    answer: [1],
    explain: "FortiGate queries the FDN instead of downloading the web filtering/spam database because of its size and the frequency of changes. Queries use UDP or HTTPS for speed and require reliable internet connectivity."
  },
  {
    lesson: 1, type: "single",
    q: "Which statement about concurrent administrative sessions is true?",
    options: [
      "They are required for FortiManager access",
      "Disallowing them helps avoid administrators accidentally overwriting each other's settings",
      "They can only be used on the CLI",
      "They disable the idle timeout"
    ],
    answer: [1],
    explain: "You can disallow concurrent sessions to avoid accidentally overwriting settings. Allowing them lets an admin open multiple browser tabs and CLI sessions, but may result in conflicting edits of the same settings over different connections."
  }
);
