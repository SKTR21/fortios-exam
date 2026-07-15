/* Lesson 05 — Firewall Authentication */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 5, type: "single",
    q: "Which firewall authentication method cannot be enabled without first configuring another authentication method?",
    options: [
      "Local password authentication",
      "Server-based password authentication",
      "Two-factor authentication",
      "RADIUS authentication"
    ],
    answer: [2],
    explain: "Two-factor authentication is enabled on top of an existing method — it cannot be enabled without first configuring local or server-based password authentication. It requires something you know (password) and something you have (token or certificate)."
  },
  {
    lesson: 5, type: "single",
    q: "With server-based (remote) password authentication, which device evaluates the user credentials?",
    options: [
      "FortiGate",
      "The remote authentication server",
      "The user's endpoint",
      "FortiAnalyzer"
    ],
    answer: [1],
    explain: "FortiGate sends the entered credentials to the remote authentication server, and the server responds indicating whether they are valid. It is the remote authentication server — not FortiGate — that evaluates the user credentials."
  },
  {
    lesson: 5, type: "single",
    q: "Which remote authentication server type is configurable only through the CLI?",
    options: ["RADIUS", "TACACS+", "LDAP", "POP3"],
    answer: [3],
    explain: "When creating user accounts pointing to a remote authentication server, the server type can be RADIUS, TACACS+, or LDAP on the GUI — POP3 is only configurable through the CLI."
  },
  {
    lesson: 5, type: "single",
    q: "In LDAP, what is the name of the operation in which the LDAP server authenticates the user?",
    options: ["Search", "Compare", "Bind", "Query"],
    answer: [2],
    explain: "Binding is the operation in which the LDAP server authenticates the user. If successful, binding allows the user access to the LDAP server based on that user's permissions."
  },
  {
    lesson: 5, type: "multi",
    q: "Which two statements about LDAP security are true? (Choose two.)",
    options: [
      "LDAP on port 389 sends the password in clear text and is not secure",
      "LDAPS uses port 636 for communication",
      "LDAP on port 389 is encrypted by default",
      "LDAPS uses port 514"
    ],
    answer: [0, 1],
    explain: "LDAP on port 389 is not secure because it sends the password in clear text; using LDAPS is highly recommended. For a secure connection you enable Secure Connection with LDAPS (port 636) or STARTTLS, plus the CA certificate that verifies the server certificate."
  },
  {
    lesson: 5, type: "single",
    q: "In an LDAP server configuration on FortiGate, what does the Distinguished Name (DN) setting identify?",
    options: [
      "The user's login attribute",
      "The top of the tree where the users are located, in correct X.500/LDAP format",
      "The administrator password",
      "The LDAP group filter"
    ],
    answer: [1],
    explain: "The Distinguished Name identifies the top of the LDAP tree where users are located — generally the dc value, though it can be a specific container or OU (e.g. ou=people,dc=abc,dc=com). The Common Name Identifier is the attribute used to find the username (AD commonly uses sAMAccountName or cn)."
  },
  {
    lesson: 5, type: "single",
    q: "When must you use the Regular bind type in the FortiGate LDAP configuration?",
    options: [
      "When the LDAP server uses port 636",
      "When searching across multiple domains, requiring credentials of a user authorized to perform LDAP queries",
      "When users are stored under a single OU",
      "When two-factor authentication is enabled"
    ],
    answer: [1],
    explain: "You must use the Regular bind type if you are searching across multiple domains and require the credentials of a user authorized to perform LDAP queries (for example, an LDAP administrator)."
  },
  {
    lesson: 5, type: "single",
    q: "Which RADIUS reply indicates that the server is requesting a secondary password, token, or certificate?",
    options: ["ACCESS-ACCEPT", "ACCESS-REJECT", "ACCESS-CHALLENGE", "ACCESS-TOKEN"],
    answer: [2],
    explain: "ACCESS-CHALLENGE means the server requests a secondary password ID, token, or certificate — the typical reply when two-factor authentication is used. ACCESS-ACCEPT means correct credentials; ACCESS-REJECT means wrong credentials. Not all RADIUS clients support the challenge method."
  },
  {
    lesson: 5, type: "single",
    q: "When the RADIUS Authentication Method is set to Default, which protocols does FortiGate try, and in which order?",
    options: [
      "chap, pap, mschap",
      "pap, mschap2, chap",
      "mschap2, mschap, pap",
      "pap only"
    ],
    answer: [1],
    explain: "If you select Default, FortiGate uses pap, mschap2, and chap in that order. FortiGate must also be listed as a client on the RADIUS server, or the server will not reply to queries."
  },
  {
    lesson: 5, type: "single",
    q: "Which CLI command tests whether a user's credentials can successfully authenticate against a remote server?",
    options: [
      "`execute ping authserver`",
      "`diagnose test authserver`",
      "`get user adgrp`",
      "`diagnose debug radius`"
    ],
    answer: [1],
    explain: "Use diagnose test authserver on the CLI to test whether a user's credentials can successfully authenticate. It reports success, failure, and group membership details. The GUI Test Connectivity button only tests the connection to the server, not user credentials."
  },
  {
    lesson: 5, type: "single",
    q: "What is the risk of enabling the `Include in every User Group` option on a RADIUS server configuration?",
    options: [
      "The server rejects all authentications",
      "The RADIUS server and all its users are added to every user group created on FortiGate",
      "The shared secret is exposed",
      "Backup servers stop working"
    ],
    answer: [1],
    explain: "Include in every User Group adds the RADIUS server — and all users who can authenticate against it — to every user group created on FortiGate. Enable it only in very specific scenarios."
  },
  {
    lesson: 5, type: "multi",
    q: "Which two statements about one-time passwords (OTPs) are true? (Choose two.)",
    options: [
      "OTPs change at regular intervals and can be used only once",
      "FortiToken 200 generates a new six-digit password every 60 seconds by default",
      "OTPs remain valid indefinitely once generated",
      "OTPs delivered by email do not require user contact information"
    ],
    answer: [0, 1],
    explain: "OTPs are more secure than static passwords because the passcode changes at regular intervals, is valid for a short time, and cannot be reused. FortiToken generates a new six-digit password every 60 seconds by default. To deliver an OTP over email or SMS, the user account must contain contact information."
  },
  {
    lesson: 5, type: "single",
    q: "Which two components does a token use to generate an OTP?",
    options: [
      "A seed and the time from an accurate internal clock",
      "The username and the password",
      "The serial number and the MAC address",
      "A certificate and a PIN"
    ],
    answer: [0],
    explain: "The OTP algorithm uses a seed (a unique, randomly generated number that doesn't change) and the time from an accurate clock. Both the token and the validation server must use the same seed and synchronized clocks — hence NTP is highly recommended."
  },
  {
    lesson: 5, type: "single",
    q: "How many free FortiToken Mobile activations does each FortiGate provide?",
    options: ["One", "Two", "Five", "Ten"],
    answer: [1],
    explain: "Each FortiGate (and FortiGate VM) provides two free FortiToken Mobile activations. Additional tokens must be purchased from Fortinet."
  },
  {
    lesson: 5, type: "single",
    q: "What must you use if you want the same FortiToken to authenticate on multiple FortiGate devices?",
    options: [
      "Register the token on each FortiGate",
      "A central validation server such as FortiAuthenticator",
      "A RADIUS realm",
      "An LDAP referral"
    ],
    answer: [1],
    explain: "You cannot register the same FortiToken on more than one FortiGate. To use the same token across multiple devices, use a central validation server such as FortiAuthenticator, where tokens are registered and assigned to users."
  },
  {
    lesson: 5, type: "single",
    q: "Which of the following is a passive authentication method?",
    options: [
      "Local password authentication",
      "Two-factor authentication",
      "FSSO single sign-on",
      "Captive portal login"
    ],
    answer: [2],
    explain: "Passive authentication determines user information without prompting for credentials, and occurs with single sign-on methods: FSSO, RSSO, and NTLM. Local password, server-based, and two-factor authentication are active authentication methods."
  },
  {
    lesson: 5, type: "single",
    q: "Which service is allowed through a firewall policy with authentication enabled BEFORE the user successfully authenticates?",
    options: ["HTTP", "DNS", "FTP", "Telnet"],
    answer: [1],
    explain: "No service is allowed before successful authentication except DNS, which is required to resolve host names for the authentication protocols to work. The DNS service must still be defined as allowed in the policy. HTTP (TCP 80) does not include DNS (UDP 53)."
  },
  {
    lesson: 5, type: "single",
    q: "Users behind a policy with active authentication are never prompted to log in because a fall-through policy without authentication exists below. Which CLI setting forces the authentication prompt anyway?",
    options: [
      "`set auth-on-demand always`",
      "`set auth-on-demand implicitly`",
      "`set auth-required enable`",
      "`set captive-portal enforce`"
    ],
    answer: [0],
    explain: "The auth-on-demand option has two values: implicitly (default — doesn't trigger authentication if there is a fall-through policy) and always (triggers the authentication prompt for policies with active authentication regardless of fall-through policies; traffic is not allowed until authentication succeeds)."
  },
  {
    lesson: 5, type: "single",
    q: "When active and passive authentication are combined and passive authentication successfully identifies the user, what happens?",
    options: [
      "The user still receives a login prompt",
      "The user never receives a login prompt, regardless of policy order",
      "The user is logged out after 5 minutes",
      "Active authentication overrides the passive identity"
    ],
    answer: [1],
    explain: "If FortiGate can identify the user through passive authentication, the user never receives a login prompt regardless of firewall policy order. Active authentication then acts as a backup, used only when passive authentication fails."
  },
  {
    lesson: 5, type: "single",
    q: "If you want ALL devices connecting through a specific interface to authenticate before accessing any resources, what should you configure?",
    options: [
      "Enable authentication in every firewall policy",
      "Captive portal authentication at the interface level",
      "A DoS policy",
      "auth-on-demand implicitly"
    ],
    answer: [1],
    explain: "To force all users connecting to a specific interface to authenticate, enable captive portal authentication at the interface level — all devices must authenticate before accessing any resources."
  },
  {
    lesson: 5, type: "single",
    q: "Which authentication timeout type logs the user out after an absolute time, regardless of the user's behavior?",
    options: ["Idle", "Hard", "New session", "Session-ttl"],
    answer: [1],
    explain: "Hard timeout is an absolute value: the timer starts as soon as the user authenticates and expires after the configured value regardless of behavior. Idle logs out when no packets are generated in the timeframe; new session expires authentication if no new sessions are created within the timeout."
  },
  {
    lesson: 5, type: "single",
    q: "Why are administrators NOT shown on the Firewall Users monitor page?",
    options: [
      "They are hidden for security",
      "They log in directly on FortiGate rather than authenticating through firewall policies",
      "The page only shows RADIUS users",
      "Administrators never authenticate"
    ],
    answer: [1],
    explain: "The Firewall Users page (Dashboard > Assets & Identities) shows users authenticating through firewall policies — user, group, duration, IP, traffic volume, and method — and allows disconnecting users. Administrators log in directly on FortiGate, so they are not included."
  }
);
