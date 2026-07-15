/* Lesson 08 — Antivirus */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 8, type: "single",
    q: "When all antivirus features are enabled, in which order does FortiGate apply the scanning techniques?",
    options: [
      "AI scan, grayware scan, antivirus scan",
      "Antivirus scan, grayware scan, AI scan",
      "Grayware scan, antivirus scan, AI scan",
      "The order is random"
    ],
    answer: [1],
    explain: "FortiGate applies the antivirus scan first (fastest, exact signature match), followed by the grayware scan, followed by the AI scan (which detects zero-day malware in Windows PE files)."
  },
  {
    lesson: 8, type: "single",
    q: "Which virus signature identifies files detected by the FortiGate AI scanner?",
    options: [
      "W32/Generic.AI.Malware",
      "W32/AI.Pallas.Suspicious",
      "ML/ZeroDay.Detected",
      "AI/Heuristic.Match"
    ],
    answer: [1],
    explain: "Files detected by the AI-based scan engine (trained by FortiGuard Labs to detect zero-day malware in Windows PE files) are identified with the W32/AI.Pallas.Suspicious virus signature."
  },
  {
    lesson: 8, type: "single",
    q: "Which pattern language does the FortiGuard antivirus service use for signature-based detection?",
    options: [
      "YARA rules",
      "Content pattern recognition language (CPRL)",
      "Snort signatures",
      "Regex-based CVE patterns"
    ],
    answer: [1],
    explain: "The FortiGuard antivirus service uses content pattern recognition language (CPRL), which is more efficient and accurate than traditional signature-based detection methods."
  },
  {
    lesson: 8, type: "single",
    q: "When the EMS threat feed, external malware block list, and FortiGuard outbreak prevention are all enabled, what is the checking order?",
    options: [
      "FortiGuard outbreak prevention, external blocklist, EMS threat feed, local database",
      "Antivirus local database, EMS threat feed, external malware blocklist, FortiGuard outbreak prevention database",
      "EMS threat feed, local database, FortiGuard outbreak prevention, external blocklist",
      "All are checked in parallel"
    ],
    answer: [1],
    explain: "The checking order is: antivirus local database first, then EMS threat feed, then external malware blocklist, and finally the FortiGuard outbreak prevention database."
  },
  {
    lesson: 8, type: "multi",
    q: "Which two statements about the external malware block list are true? (Choose two.)",
    options: [
      "The hash lists can contain MD5, SHA1, and SHA256 hashes written on separate lines in a plaintext file",
      "You create a malware hash external connector under Security Fabric and select it in the antivirus profile",
      "The lists must be hosted on FortiGuard servers",
      "It requires proxy-based inspection only"
    ],
    answer: [0, 1],
    explain: "External malware block lists are hosted on web servers reachable through HTTP/HTTPS URLs and contain MD5, SHA1, or SHA256 hashes, one per line in a plaintext file. You create the malware hash external connector under Security Fabric and then select it in the antivirus security profile."
  },
  {
    lesson: 8, type: "multi",
    q: "Which two statements about content disarm and reconstruction (CDR) are true? (Choose two.)",
    options: [
      "It removes active content such as hyperlinks, macros, and JavaScript from Microsoft Office and PDF files",
      "It is supported on HTTP, SMTP, POP3, and IMAP",
      "It works in flow-based inspection mode",
      "It encrypts the file before delivery"
    ],
    answer: [0, 1],
    explain: "CDR sanitizes Microsoft Office documents and PDF files (including inside ZIP archives) by removing active content — hyperlinks, embedded media, JavaScript, macros — without affecting the textual content. It is supported on HTTP, SMTP, POP3, and IMAP, and does NOT support flow-based inspection modes."
  },
  {
    lesson: 8, type: "single",
    q: "What is the default inspection mode for all new antivirus profiles?",
    options: ["Proxy-based", "Flow-based", "Certificate-based", "Stream-based"],
    answer: [1],
    explain: "Flow-based inspection is the default inspection mode for all new antivirus profiles. It uses a hybrid of the default (stream-based for HTML/JavaScript) and legacy scanning modes, chosen by the IPS engine based on file type."
  },
  {
    lesson: 8, type: "single",
    q: "In flow-based antivirus scanning, what does FortiGate do when a virus is detected in a file transfer already in progress?",
    options: [
      "It deletes the file from the server",
      "It resets the connection without sending the last piece of the file, leaving the file truncated and unusable",
      "It lets the file through but logs the event",
      "It quarantines the client machine"
    ],
    answer: [1],
    explain: "In flow-based mode, packets are delivered while being cached. When the last packet arrives, FortiGate holds it and scans the whole file. If a virus is found, FortiGate resets the connection and doesn't send the last packet — the truncated file can't be opened. The IPS engine caches the URL so a second attempt gets the block replacement message."
  },
  {
    lesson: 8, type: "single",
    q: "What is NTurbo?",
    options: [
      "A FortiGuard subscription tier",
      "An acceleration that creates a special data path to redirect traffic from the ingress interface to the IPS engine and to the egress interface",
      "A compression algorithm for logs",
      "A proxy-based caching feature"
    ],
    answer: [1],
    explain: "FortiGate models that support NTurbo can accelerate antivirus processing: it creates a special data path to redirect traffic from the ingress interface to the IPS engine and from the IPS engine to the egress interface. This acceleration does not apply to proxy-based inspection."
  },
  {
    lesson: 8, type: "multi",
    q: "Which two protocols can be inspected only with proxy-based antivirus inspection mode? (Choose two.)",
    options: ["MAPI", "SSH", "HTTP", "FTP"],
    answer: [0, 1],
    explain: "Unlike flow-based inspection, proxy-based inspection allows the antivirus profile to inspect MAPI and SSH protocol traffic, and to use the CDR feature. FortiNDR also requires proxy inspection mode."
  },
  {
    lesson: 8, type: "single",
    q: "In proxy-based antivirus inspection, when does FortiGate start scanning a downloaded file?",
    options: [
      "As each packet arrives",
      "Once the entire file is buffered",
      "After the client acknowledges receipt",
      "Only when the file exceeds the oversize limit"
    ],
    answer: [1],
    explain: "In proxy inspection, the connection is split into client-to-FortiGate and FortiGate-to-server parts. FortiGate buffers the data from the server and starts the antivirus scan once the entire file is buffered. If a virus is found, no packets are delivered and a block replacement message is sent."
  },
  {
    lesson: 8, type: "single",
    q: "What is the purpose of the Comfort Clients option?",
    options: [
      "It compresses files to speed up transfers",
      "It feeds a trickle of data while the antivirus scan completes, preventing connection or session timeouts",
      "It shows a progress bar in the browser",
      "It prioritizes VIP traffic"
    ],
    answer: [1],
    explain: "Client comforting (configured under protocol options for HTTP and FTP) slowly transmits data while FortiGate buffers and scans the file, so users don't cancel downloads or hit timeouts. Full speed resumes after a clean scan. Note that with comforting, no block replacement message appears on the first attempt."
  },
  {
    lesson: 8, type: "multi",
    q: "Which two statements about stream-based scanning in proxy mode are true? (Choose two.)",
    options: [
      "It decompresses, scans, and extracts large archives at the same time to optimize memory",
      "It supports ZIP, GZIP, BZIP2, TAR, and ISO archives over HTTP(S), FTP(S), and SCP/SFTP",
      "It supports HTTP POST",
      "It requires DLP to be enabled"
    ],
    answer: [0, 1],
    explain: "Stream-based scanning (enabled by default in proxy inspection) scans large archives by decompressing and scanning simultaneously, detecting viruses even in the middle or end of large files. It supports ZIP, GZIP, BZIP2, TAR, ISO and HTTP(S)/FTP(S)/SCP/SFTP, but not HTTP POST — and it is unsupported when DLP, quarantine, outbreak prevention, external block list, EMS threat feed, or content disarm are enabled."
  },
  {
    lesson: 8, type: "single",
    q: "Why can't FortiGate scan a password-protected archive?",
    options: [
      "The file is too large",
      "FortiGate cannot decompress it without the password, so it cannot be scanned",
      "Passwords corrupt the signature database",
      "It can scan it using the extreme database"
    ],
    answer: [1],
    explain: "Compression acts like encryption for signatures, so FortiGate must decompress files to scan them. If the archive is password protected, FortiGate can't decompress it and therefore can't scan it."
  },
  {
    lesson: 8, type: "single",
    q: "By default, how many layers of nested compression will FortiGate attempt to decompress and scan?",
    options: ["3", "12", "50", "100"],
    answer: [1],
    explain: "By default, FortiGate attempts to decompress and scan up to 12 layers deep (configurable up to the device maximum, usually 100). Increasing this is not recommended because it increases RAM usage."
  },
  {
    lesson: 8, type: "single",
    q: "In flow-based inspection, a virus is detected after several packets have already been transmitted. When does the user see the block replacement page?",
    options: [
      "Immediately on the first attempt",
      "Never",
      "On the second attempt, because FortiGate caches the URL of the infected file",
      "After the FortiGuard update"
    ],
    answer: [2],
    explain: "In flow-based mode, if the virus is detected after a few packets were transmitted, the block page is not displayed on the first attempt. FortiGate caches the URL and displays the replacement page immediately on the second attempt. In proxy mode (client comforting disabled) the block page appears immediately."
  },
  {
    lesson: 8, type: "single",
    q: "Which CLI command forces an update of the antivirus definitions database?",
    options: ["`execute update-av`", "`execute av-refresh`", "`diagnose autoupdate force`", "`get system av-update`"],
    answer: [0],
    explain: "With a valid license and an antivirus profile applied on at least one firewall policy, you can force an antivirus definitions update with execute update-av."
  },
  {
    lesson: 8, type: "single",
    q: "FortiGuard antivirus updates are failing. Which hostname must FortiGate be able to resolve, and which port must be open on any upstream firewall?",
    options: [
      "guard.fortinet.com and UDP 53",
      "update.fortinet.net and TCP 443",
      "fds.fortinet.com and TCP 8888",
      "av.fortiguard.com and UDP 514"
    ],
    answer: [1],
    explain: "Most update issues are connectivity problems: make sure FortiGate has a stable internet connection, can resolve DNS for update.fortinet.net, and that TCP port 443 is open on any firewall between FortiGate and the internet."
  },
  {
    lesson: 8, type: "single",
    q: "Which CLI command displays the current antivirus engine and signature versions?",
    options: [
      "`diagnose antivirus database-info`",
      "`diagnose autoupdate versions`",
      "`get system performance status`",
      "`diagnose antivirus test \"get scantime\"`"
    ],
    answer: [1],
    explain: "diagnose autoupdate versions displays the current antivirus engine and signature versions. diagnose antivirus database-info shows database info, get system performance status shows one-minute statistics, and diagnose antivirus test \"get scantime\" shows scan times for infected files."
  },
  {
    lesson: 8, type: "single",
    q: "Which statement about the FortiGuard Virus Outbreak Protection Service (VOS) is true?",
    options: [
      "It requires the antivirus engine scan to be enabled",
      "The antivirus database queries FortiGuard with the hash of a scanned file, using third-party malware hash signatures from the Global Threat Intelligence database",
      "It only works in flow mode",
      "It replaces the antivirus signature database"
    ],
    answer: [1],
    explain: "VOS subsidizes the antivirus database with third-party malware hash signatures curated by FortiGuard. The database queries FortiGuard with the scanned file's hash; a match means the file is malicious. You don't have to enable the antivirus engine scan, but you need a valid FortiGuard outbreak prevention license."
  }
);
