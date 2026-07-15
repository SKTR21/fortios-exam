/* Lesson 09 — Web Filtering */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 9, type: "single",
    q: "Which are the three main components of web filtering in FortiOS?",
    options: [
      "Web content filtering, URL filtering, and the FortiGuard Web Filtering service",
      "DNS filtering, IPS, and application control",
      "Antivirus, SSL inspection, and quotas",
      "Category filtering, safe search, and quotas"
    ],
    answer: [0],
    explain: "The three main components are: web content filtering (blocks pages containing specified words/patterns), URL filtering (blocks or exempts pages by URL/pattern, including malicious URLs from FortiSandbox), and the FortiGuard Web Filtering service (category-based filtering)."
  },
  {
    lesson: 9, type: "single",
    q: "A user connects to youtube.com from a browser that does NOT support SNI, and the policy uses SSL certificate inspection. Which category does FortiGate use?",
    options: [
      "The youtube.com category",
      "The google.com category, because FortiGate falls back to the CN field of the server certificate",
      "An unrated category",
      "The connection is blocked"
    ],
    answer: [1],
    explain: "Without SNI, FortiGate retrieves the FQDN from the CN field of the server certificate. The CN in youtube.com's certificate is google.com, so FortiGate incorrectly assumes the connection is to google.com and uses that category."
  },
  {
    lesson: 9, type: "single",
    q: "With the Server certificate SNI check set to Strict, what does FortiGate do when the SNI does not match the CN or SAN of the server certificate?",
    options: [
      "It uses the CN domain for rating",
      "It closes the client connection",
      "It rates based on IP address",
      "It allows the connection unrated"
    ],
    answer: [1],
    explain: "With Enable, FortiGate uses the CN domain if the SNI doesn't match the CN/SAN. With Strict, FortiGate closes the client connection on a mismatch. With Disable, FortiGate always rates URLs based on the FQDN."
  },
  {
    lesson: 9, type: "single",
    q: "What happens if the FortiGuard web filter contract expires and is not renewed within the grace period?",
    options: [
      "Web filtering keeps working with the cached database forever",
      "After the two-day grace period, every rating request returns a rating error, and by default FortiGate blocks pages that return rating errors",
      "FortiGate switches automatically to DNS filtering",
      "All websites are allowed"
    ],
    answer: [1],
    explain: "FortiGuard category filtering is a live service requiring an active contract. After expiry there is a two-day grace period; afterwards FortiGate reports a rating error for every request, and by default blocks pages that return rating errors (changeable with Allow websites when a rating error occurs)."
  },
  {
    lesson: 9, type: "single",
    q: "Which device can act as a local FortiGuard server for web filtering ratings?",
    options: ["FortiAnalyzer", "FortiManager", "FortiSandbox", "FortiMail"],
    answer: [1],
    explain: "You can configure FortiManager to act as a local FortiGuard server: download the databases to FortiManager and configure FortiGate to validate categories against FortiManager instead of FortiGuard."
  },
  {
    lesson: 9, type: "multi",
    q: "Which two statements about FortiGuard category actions are true? (Choose two.)",
    options: [
      "Allow permits access without creating a web filter security log",
      "Monitor permits access and creates a security log",
      "Block permits access but flags the session",
      "Warning permanently blocks the site"
    ],
    answer: [0, 1],
    explain: "Allow permits access to the category without creating a log. Monitor allows access and creates a security log. Block prevents access and creates a log with a replacement message. Warning informs the user but lets them proceed; Authenticate blocks unless valid credentials are entered."
  },
  {
    lesson: 9, type: "single",
    q: "A user clicks Proceed on a Warning page. Which logs are generated?",
    options: [
      "A single allowed log",
      "First a blocked log for the initial attempt, then a passthrough log with the message 'URL belongs to a category with warnings enabled'",
      "No logs are generated for warnings",
      "Only an authentication log"
    ],
    answer: [1],
    explain: "The first connection attempt is blocked and logged with action blocked; when the user clicks Proceed, another web filter log is generated with action passthrough and the message 'URL belongs to a category with warnings enabled'. The warning interval is customizable."
  },
  {
    lesson: 9, type: "single",
    q: "What does the Authenticate action in FortiGuard category filtering do?",
    options: [
      "Requires re-login to the FortiGate GUI",
      "Blocks the site unless the user enters valid credentials from an allowed user group",
      "Sends the user a FortiToken push",
      "Rates the site again with FortiGuard"
    ],
    answer: [1],
    explain: "Authenticate blocks the requested websites unless the user successfully authenticates (local or remote via LDAP, RADIUS, etc.). You define which user groups may override the block, and a customizable timer controls how long access lasts before re-authentication."
  },
  {
    lesson: 9, type: "multi",
    q: "Which two statements about web filter quotas are true? (Choose two.)",
    options: [
      "Quotas allow daily access by time or bandwidth and reset at midnight",
      "Quotas can be applied to the Monitor, Warning, and Authenticate actions",
      "Quotas apply to the Block action",
      "Quotas reset every hour"
    ],
    answer: [0, 1],
    explain: "Quotas allow daily access for a specific length of time or bandwidth and reset at midnight. Once the daily quota is reached, FortiGate blocks the traffic and shows a replacement page. Quotas apply to Monitor, Warning, and Authenticate actions."
  },
  {
    lesson: 9, type: "single",
    q: "In static URL filtering, which action allows traffic from trusted sources to bypass ALL security inspections?",
    options: ["Allow", "Monitor", "Exempt", "Pass"],
    answer: [2],
    explain: "Exempt allows traffic from trusted sources to bypass all security inspections. Allow permits access but the traffic still goes through the remaining operations (FortiGuard web filter, content filter, antivirus); Monitor allows while logging, still subject to other inspections."
  },
  {
    lesson: 9, type: "single",
    q: "What is the web filtering inspection order when multiple features are enabled?",
    options: [
      "FortiGuard category filtering, static URL filter, advanced filters",
      "Local static URL filter, FortiGuard category filtering, advanced filters",
      "Advanced filters, static URL filter, FortiGuard category filtering",
      "All checks run in parallel"
    ],
    answer: [1],
    explain: "The inspection order is: 1) local static URL filter, 2) FortiGuard category filtering (to determine a rating), 3) advanced filters (safe search, removing ActiveX, etc.). If there is no match at a step, FortiGate moves to the next enabled check."
  },
  {
    lesson: 9, type: "single",
    q: "Which three pattern types are available in static URL filtering?",
    options: [
      "Simple, Regular Expressions, and Wildcard",
      "Exact, Prefix, and Suffix",
      "Domain, Path, and Query",
      "Glob, Regex, and CIDR"
    ],
    answer: [0],
    explain: "URL filtering supports three pattern types: Simple, Regular Expressions, and Wildcard. Configured URLs are checked top to bottom against visited websites, and the first match applies its action."
  },
  {
    lesson: 9, type: "single",
    q: "Which CLI command displays the list of FortiGuard rating servers with weight, RTT, flags, and lost-packet statistics?",
    options: [
      "`diagnose debug rating`",
      "`get webfilter status`",
      "`diagnose test application urlfilter`",
      "`execute ping guard.fortinet.net`"
    ],
    answer: [0],
    explain: "diagnose debug rating displays the FortiGuard servers with their weight (based on time zone difference), RTT, flags (D=IP from DNS, I=contract server contacted, T=being timed, F=failed), time zone, request counts, and current/total lost requests."
  },
  {
    lesson: 9, type: "single",
    q: "With FortiGuard anycast enabled (the default), how does FortiGate perform live web filtering queries?",
    options: [
      "Over UDP port 53 to multiple servers",
      "Over HTTPS port 443 to a single anycast IP address",
      "Over TCP port 8888 to regional servers",
      "Over ICMP"
    ],
    answer: [1],
    explain: "By default FortiGate enforces HTTPS port 443 for live filtering, and with fortiguard-anycast enabled the FortiGuard domain resolves to a single anycast IP — the only entry in the server list. Disabling anycast makes other ports/protocols available (HTTPS 53/8888, UDP 443/53/8888)."
  },
  {
    lesson: 9, type: "single",
    q: "Why can using UDP port 53 for FortiGuard queries be a problem?",
    options: [
      "It is slower than TCP",
      "Any inspection reveals that this traffic is not DNS and prevents the service from working",
      "It requires a special license",
      "It only works with IPv6"
    ],
    answer: [1],
    explain: "If you use UDP port 53, any kind of inspection reveals the traffic is not real DNS and blocks the service. You can switch to UDP 443 or 8888, or HTTPS — but those ports aren't guaranteed to be open in all networks."
  },
  {
    lesson: 9, type: "single",
    q: "What is the benefit of enabling the Web Filter cache?",
    options: [
      "It stores full web pages for offline browsing",
      "FortiGate keeps recent rating responses in memory, avoiding repeated FortiGuard rating requests and speeding up ratings",
      "It disables the need for a FortiGuard license",
      "It caches user credentials"
    ],
    answer: [1],
    explain: "With the Web Filter cache enabled, FortiGate maintains a list of recent website rating responses in memory. Known URLs don't trigger a new rating request — a memory lookup is much faster than a round trip on the internet."
  },
  {
    lesson: 9, type: "single",
    q: "What does the 'Rate URLs by domain and IP address' option do?",
    options: [
      "Rates only the IP address",
      "Sends both the URL domain and the IP address (except private IPs) to FortiGuard, using a hard-coded rating weight when categories differ",
      "Blocks all IP-based URLs",
      "Disables the SNI check"
    ],
    answer: [1],
    explain: "With this option, FortiGate always sends the URL domain name and the packet's IP address (except private addresses) to FortiGuard for rating. If different categories come back for the IP and the domain, FortiGate uses the hard-coded rating weight to decide the result."
  },
  {
    lesson: 9, type: "multi",
    q: "Web filtering is not inspecting HTTPS traffic. Which two configurations should you verify? (Choose two.)",
    options: [
      "That the firewall policy includes an SSL inspection profile with at least certificate inspection",
      "That the correct web filter profile is applied on the firewall policy and its feature set matches the policy inspection mode",
      "That DoS policies are enabled",
      "That ARP reply is enabled on the WAN interface"
    ],
    answer: [0, 1],
    explain: "Most issues are misconfiguration: ensure the SSL Inspection field has a profile with at least SSL certificate inspection, the correct web filter profile is applied to the policy, and the inspection mode matches the profile's feature set."
  },
  {
    lesson: 9, type: "single",
    q: "Which statement about flow-based web filtering (FortiOS 7.4.4 and later) is true?",
    options: [
      "It buffers the entire page before analysis",
      "It supports safe search and restrictions on YouTube and Vimeo access",
      "It supports more actions than proxy-based filtering",
      "It requires 2 GB of RAM minimum"
    ],
    answer: [1],
    explain: "Flow-based inspection analyzes and forwards packets as received (faster response, fewer timeouts). From FortiOS 7.4.4, flow-based web filter profiles support safe search and YouTube/Vimeo restrictions. It still offers fewer features and actions than proxy-based mode."
  }
);
