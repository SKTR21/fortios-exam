/* Lesson 02 — Logging and Monitoring */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 2, type: "single",
    q: "Which are the three main log types on FortiGate?",
    options: [
      "Traffic, event, and security",
      "Forward, local, and sniffer",
      "System, user, and VPN",
      "UTM, DLP, and antivirus"
    ],
    answer: [0],
    explain: "FortiGate has three types of logs: traffic, event, and security. Each type is divided into subtypes (for example, traffic logs contain forward, local, and sniffer subtypes)."
  },
  {
    lesson: 2, type: "single",
    q: "Which traffic log subtype contains information about traffic sent directly to and from the FortiGate management IP addresses, including GUI connections and FortiGuard queries?",
    options: ["Forward", "Local", "Sniffer", "System"],
    answer: [1],
    explain: "Local traffic logs contain information about traffic sent directly to and from the FortiGate management IP addresses, including connections to the GUI and FortiGuard queries. Forward logs are for traffic accepted/rejected by firewall policies; sniffer logs are for one-arm sniffer traffic."
  },
  {
    lesson: 2, type: "single",
    q: "Under which condition are security logs and their subtypes visible in the FortiGate GUI?",
    options: [
      "Always, they are a permanent menu item",
      "Only if security logs have been created — otherwise the menu item does not appear",
      "Only when FortiAnalyzer is connected",
      "Only when disk logging is disabled"
    ],
    answer: [1],
    explain: "Security logs and subtypes are visible in the GUI only if logs are created within it. If no security logs exist, the menu item does not appear."
  },
  {
    lesson: 2, type: "single",
    q: "Which log severity level is rarely used unless you are actively investigating an issue with Fortinet Support?",
    options: ["Information", "Notification", "Debug", "Alert"],
    answer: [2],
    explain: "The debug level adds diagnostic information to an event log and is rarely used unless you are actively investigating an issue with Fortinet Support. Generally the lowest level you should use is information."
  },
  {
    lesson: 2, type: "multi",
    q: "Which two statements about the structure of a FortiGate log message are true? (Choose two.)",
    options: [
      "The header contains fields common to all log types, such as date/time, log category, severity level, and VDOM",
      "The body describes the reason the log was created and the actions FortiGate took",
      "The header fields vary by log type and subtype",
      "The body is identical for all log types"
    ],
    answer: [0, 1],
    explain: "Every log message has a header and a body. The header contains fields common to all log types (date/time, log identifier, category, severity, VDOM). The body varies by type and subtype and describes why the log was created and what actions FortiGate took."
  },
  {
    lesson: 2, type: "single",
    q: "By default, how long are logs stored on the FortiGate local disk before being deleted?",
    options: ["24 hours", "7 days", "30 days", "1 year"],
    answer: [1],
    explain: "By default, logs older than seven days are deleted from the disk. This value is configurable."
  },
  {
    lesson: 2, type: "single",
    q: "What is a requirement for information to appear on the FortiView dashboards with historical data?",
    options: [
      "Reliable logging must be enabled",
      "Disk logging must be enabled",
      "A syslog server must be configured",
      "An active FortiCloud subscription"
    ],
    answer: [1],
    explain: "You must enable disk logging for information to appear on the FortiView dashboards. If disabled, logs display in real time only."
  },
  {
    lesson: 2, type: "single",
    q: "How long does the free tier of FortiCloud retain FortiGate logs?",
    options: ["7 days", "30 days", "90 days", "1 year"],
    answer: [0],
    explain: "Every FortiGate offers a free FortiCloud tier that keeps logs for seven days. You must upgrade to the paid service to retain logs for one year."
  },
  {
    lesson: 2, type: "multi",
    q: "Which two statements correctly compare FortiAnalyzer and FortiManager for logging? (Choose two.)",
    options: [
      "They share a common hardware and software platform and both can receive logs",
      "FortiManager's primary purpose is central management, so its daily log volume is limited to a fixed amount",
      "FortiAnalyzer requires local disk logging to be enabled on FortiGate",
      "FortiManager stores more logs per day than FortiAnalyzer"
    ],
    answer: [0, 1],
    explain: "FortiAnalyzer and FortiManager share a common platform and both can take log entries. FortiManager's primary purpose is central management of FortiGate devices, so log volumes are limited to a fixed amount per day — less than FortiAnalyzer, whose primary purpose is storing and analyzing logs. Local logging is not required to log to either."
  },
  {
    lesson: 2, type: "single",
    q: "In which FortiAnalyzer operating mode does the device act as a central log aggregator for one or more log collectors?",
    options: ["Collector mode", "Analyzer mode", "Manager mode", "Forwarder mode"],
    answer: [1],
    explain: "In analyzer mode (the default operating mode), FortiAnalyzer acts as a central log aggregator for one or more log collectors, such as a FortiAnalyzer in collector mode."
  },
  {
    lesson: 2, type: "single",
    q: "Which statement about FortiAnalyzer collector mode is true?",
    options: [
      "It allows full event management and reporting",
      "Its only purpose is to collect logs and forward them in their original binary format",
      "It converts all logs to SQL format before forwarding",
      "It is the default operating mode"
    ],
    answer: [1],
    explain: "In collector mode, FortiAnalyzer collects logs from multiple devices and forwards them in their original binary format to another device (such as an analyzer-mode FortiAnalyzer, syslog, or CEF server). A collector does not allow event management or reporting."
  },
  {
    lesson: 2, type: "single",
    q: "How does FortiAnalyzer process incoming logs?",
    options: [
      "Logs are stored only in the SQL database",
      "Logs are first stored in raw format for archiving, then inserted into the SQL database for viewing and reports",
      "Logs are immediately converted to PDF reports",
      "Logs are compressed and deleted after insertion"
    ],
    answer: [1],
    explain: "FortiAnalyzer first stores incoming logs in raw format for archive purposes (not viewable in FortiView or Log View). It then inserts the logs into the SQL database, where you can view them and run reports."
  },
  {
    lesson: 2, type: "single",
    q: "Which port and protocol does FortiGate use by default to send logs to FortiAnalyzer?",
    options: ["TCP 514", "UDP 514", "TCP 443", "UDP 161"],
    answer: [1],
    explain: "FortiGate uses UDP port 514 for log transmission by default. When you enable reliable logging, the transport changes from UDP to TCP."
  },
  {
    lesson: 2, type: "multi",
    q: "Which two statements about reliable logging are true? (Choose two.)",
    options: [
      "It changes the log transport delivery method from UDP to TCP",
      "It is automatically enabled when you enable FortiAnalyzer logging from the FortiAnalyzer GUI",
      "It is automatically enabled when you use the FortiGate Fabric Connector",
      "It disables SSL encryption of log traffic"
    ],
    answer: [0, 1],
    explain: "Reliable logging changes transport from UDP to TCP. It is auto-enabled when you enable logging using the FortiAnalyzer GUI, but NOT when using the CLI or the FortiGate Fabric Connector. With reliable logging you can optionally encrypt communications using SSL-encrypted OFTP traffic (enc-algorithm)."
  },
  {
    lesson: 2, type: "single",
    q: "When FortiGate and FortiAnalyzer both run version 7.2 or later with reliable logging, how does FortiGate confirm log delivery?",
    options: [
      "Using ICMP keepalives",
      "Keeping logs in a confirm queue and tracking sequence numbers (seq_no) received by FortiAnalyzer",
      "Requesting an MD5 checksum of each log file",
      "Waiting for a syslog acknowledgment packet"
    ],
    answer: [1],
    explain: "FortiGate keeps logs in a confirm queue until it verifies FortiAnalyzer received them, using sequence numbers (seq_no). FortiOS periodically queries FortiAnalyzer for the latest seq_no received and clears the confirm queue up to that number."
  },
  {
    lesson: 2, type: "single",
    q: "Which FortiGate feature lets you store logs on the local disk and upload them to FortiAnalyzer at a scheduled low-bandwidth time?",
    options: [
      "Reliable logging",
      "The store-and-upload option, configurable on the CLI only",
      "Log rolling",
      "FortiView archiving"
    ],
    answer: [1],
    explain: "If the FortiGate model includes an internal hard drive, the store-and-upload option lets you store logs on disk and upload them to FortiAnalyzer or FortiManager at a scheduled time. It is configurable on the CLI only."
  },
  {
    lesson: 2, type: "single",
    q: "On the FortiGate GUI, how can you quickly view all logs matching a specific firewall policy?",
    options: [
      "Right-click the policy and select Show Matching Logs — a filter based on the policy UUID is applied automatically",
      "Export all logs to CSV and search manually",
      "Enable debug level logging on the policy",
      "Use the FortiView summary widget"
    ],
    answer: [0],
    explain: "Right-click the policy and select Show Matching Logs. FortiGate takes you to the Forward Traffic page with a filter automatically set based on the policy's universally unique identifier (UUID)."
  },
  {
    lesson: 2, type: "single",
    q: "Which CLI command displays log messages previously selected with `execute log filter`?",
    options: ["`get log messages`", "`execute log display`", "`diagnose log show`", "`show log all`"],
    answer: [1],
    explain: "You can view logs on the CLI using the execute log display command, which shows the messages configured with execute log filter (up to a maximum of 1000 lines). Logs appear in raw format."
  },
  {
    lesson: 2, type: "single",
    q: "What is a log group in FortiAnalyzer?",
    options: [
      "A physical partition of the FortiAnalyzer disk",
      "A virtual grouping of devices in a single logical object that does not occupy additional disk space",
      "A separate SQL database per ADOM",
      "A group of administrators with log view permissions"
    ],
    answer: [1],
    explain: "A log group is a group of devices placed together in a single logical object. Log groups are virtual, so they don't have SQL databases or occupy additional disk space."
  },
  {
    lesson: 2, type: "single",
    q: "For effective logging, what does Fortinet recommend regarding FortiGate system time?",
    options: [
      "Setting the time manually every week",
      "Synchronizing with an NTP server",
      "Using the browser time of the administrator",
      "Disabling time zones"
    ],
    answer: [1],
    explain: "Log timestamps must be accurate. Fortinet recommends keeping FortiGate time correct automatically by synchronizing with an NTP server."
  }
);
