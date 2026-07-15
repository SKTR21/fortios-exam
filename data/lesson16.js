/* Lesson 16 — FortiSASE */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 16, type: "multi",
    q: "Which two challenges of traditional VPN/data-center-centric architectures does SASE address? (Choose two.)",
    options: [
      "Inconsistent security, where access levels depend on the user's 'trust profile' (remote vs. branch)",
      "Lack of visibility into remotely accessed SaaS traffic",
      "Shortage of IPv4 addresses",
      "Excessive costs of Ethernet cabling"
    ],
    answer: [0, 1],
    explain: "Traditional architectures suffer from inconsistent security (remote 'untrusted' users vs. 'trusted' branch users, and unprotected BYOD internet access), lack of visibility/control over SaaS traffic, and performance issues from routing everything through a VPN."
  },
  {
    lesson: 16, type: "single",
    q: "On which security principle is SASE built?",
    options: [
      "Defense in depth",
      "Zero trust — never trust, always verify",
      "Trust but verify",
      "Perimeter-first security"
    ],
    answer: [1],
    explain: "SASE is built on a zero-trust security posture: every user, device, and application is continuously authenticated and authorized, no matter where they are."
  },
  {
    lesson: 16, type: "multi",
    q: "Which two services are part of the cloud-delivered security service edge (SSE)? (Choose two.)",
    options: [
      "Secure web gateway (SWG) and Firewall-as-a-Service (FWaaS)",
      "Zero trust network access (ZTNA) and cloud access security broker (CASB)",
      "MPLS circuit provisioning",
      "Physical switch management"
    ],
    answer: [0, 1],
    explain: "SASE combines on-premises networking/security with SD-WAN plus cloud-delivered SSE. SSE includes SWG and FWaaS to protect from web threats, ZTNA for explicit identity-based access, and CASB to secure SaaS access and protect sensitive data."
  },
  {
    lesson: 16, type: "single",
    q: "How does SASE reduce latency for off-net endpoints?",
    options: [
      "By compressing all traffic",
      "By having endpoints connect to the closest point of presence (POP) of the cloud-delivered security service",
      "By caching SaaS applications locally",
      "By using UDP instead of TCP"
    ],
    answer: [1],
    explain: "SASE reduces latency by having off-net endpoints connect to the closest POP, scales dynamically to meet traffic demands, and reduces congestion by distributing endpoint traffic across geographically spread POPs."
  },
  {
    lesson: 16, type: "single",
    q: "What are the three main FortiSASE use cases?",
    options: [
      "SIA (secure internet access), SPA (secure private access), and SSA (secure SaaS access)",
      "VPN, NAT, and routing",
      "IaaS, PaaS, and SaaS",
      "SWG, DNS, and DHCP"
    ],
    answer: [0],
    explain: "FortiSASE provides SIA (secure web browsing protecting from known and unknown threats), SPA (explicit application access with zero trust or SD-WAN integration), and SSA (shadow IT visibility and data loss prevention)."
  },
  {
    lesson: 16, type: "single",
    q: "In agent-based FortiSASE deployment, how does FortiClient connect to FortiSASE by default?",
    options: [
      "Using a PAC file",
      "Using an IPsec VPN tunnel",
      "Using GRE",
      "Using a VXLAN overlay"
    ],
    answer: [1],
    explain: "Agent-based deployment is the most common use case: FortiClient connects to FortiSASE using a secure VPN tunnel (IPsec by default), and FortiSASE acts as a firewall between the endpoint and the internet. It also supports ZTNA compliance checks."
  },
  {
    lesson: 16, type: "multi",
    q: "Which two statements about the agentless (SWG) FortiSASE deployment are true? (Choose two.)",
    options: [
      "FortiSASE distributes a PAC file and acts as an explicit web proxy, securing only web protocols such as HTTP and HTTPS",
      "Non-web traffic bypasses FortiSASE and goes directly to the internet",
      "ZTNA tags are fully supported",
      "It requires FortiClient installed on the endpoint"
    ],
    answer: [0, 1],
    explain: "Agentless deployment requires no FortiClient, and ZTNA tags are not supported. FortiSASE acts as an SWG, distributing a PAC file to enable an explicit web proxy that secures only web traffic (HTTP/HTTPS); all other traffic goes directly to the internet. It's recommended for unmanaged endpoints like contractors."
  },
  {
    lesson: 16, type: "single",
    q: "To connect to FortiSASE in SWG mode, what must be configured on each endpoint?",
    options: [
      "An IPsec tunnel",
      "Proxy settings in the network or browser settings pointing to the FortiSASE servers",
      "A ZTNA tag",
      "A VXLAN interface"
    ],
    answer: [1],
    explain: "In SWG mode, each endpoint must configure proxy settings within its network or browser settings to point to the FortiSASE servers — individually, or pushed centrally via an enterprise management system."
  },
  {
    lesson: 16, type: "single",
    q: "What does the LAN extension configuration mode on FortiSASE provide?",
    options: [
      "A dedicated MPLS circuit",
      "Remote thin-edge connectivity: FortiExtender or FortiGate forms an IPsec tunnel to FortiSASE with a VXLAN over it, creating a layer 2 network",
      "A local FortiAnalyzer instance",
      "Wireless mesh networking"
    ],
    answer: [1],
    explain: "LAN extension lets FortiExtender or an edge FortiGate provide remote thin-edge connectivity: the device discovers the FortiSASE access controller, forms an IPsec tunnel, and a VXLAN is established over it to create a layer 2 network between FortiSASE and the remote network — offloading inspection from the edge device."
  },
  {
    lesson: 16, type: "single",
    q: "Which authentication methods does FortiSASE support for user onboarding?",
    options: [
      "Local database only",
      "Local database, RADIUS, LDAP, and SAML for SSO",
      "TACACS+ only",
      "Kerberos and NTLM"
    ],
    answer: [1],
    explain: "FortiSASE supports many authentication servers: local database, RADIUS, LDAP, and SAML for SSO. In SSO, the service provider fields are preconfigured on FortiSASE and must be added to your IdP; you then enter the IdP configuration on FortiSASE."
  },
  {
    lesson: 16, type: "multi",
    q: "Which two statements about the FortiSASE secure private access (SPA) options are true? (Choose two.)",
    options: [
      "Direct application access without traversing POPs is ideal for latency-sensitive applications, with ZTNA enforced but no inline inspection",
      "Access through FortiSASE POPs provides inline security inspection plus SD-WAN traffic optimization",
      "Only one of the two options supports ZTNA",
      "Traffic through POPs cannot reach private data centers"
    ],
    answer: [0, 1],
    explain: "SPA offers two options: direct access (latency-sensitive apps; ZTNA enforced but traffic is not inspected inline) and access through FortiSASE POPs (inline inspection plus SD-WAN benefits toward the hub/datacenter FortiGate). Both support ZTNA with continuous posture verification."
  },
  {
    lesson: 16, type: "single",
    q: "How does inline CASB in FortiSASE restrict tenant access to SaaS applications?",
    options: [
      "By blocking all SaaS traffic",
      "By using web filtering with SSL deep inspection to intercept and customize HTTP headers for outgoing traffic",
      "By API scanning of data at rest",
      "By DNS sinkholing"
    ],
    answer: [1],
    explain: "Inline CASB uses application control with IPS protocol decoders to detect application traffic even on nonstandard ports. FortiSASE uses web filtering and SSL deep inspection to intercept HTTP headers and modify them for outgoing traffic — customizing headers to restrict tenant access and control SaaS application behavior."
  },
  {
    lesson: 16, type: "single",
    q: "What is the difference between inline CASB and out-of-band CASB?",
    options: [
      "Inline scans data at rest; out-of-band scans data in motion",
      "Inline detects data in motion as it passes to the cloud application; out-of-band uses an API to scan data already uploaded (at rest)",
      "They are identical",
      "Out-of-band requires FortiClient"
    ],
    answer: [1],
    explain: "Inline CASB scans data in motion, as it passes from the endpoint to the cloud application. Out-of-band CASB uses an API to connect to the cloud application and scans data at rest (already uploaded). Out-of-band CASB is configured on the FortiCASB portal, independent of FortiSASE configurations."
  },
  {
    lesson: 16, type: "single",
    q: "Which FortiSASE feature isolates browser sessions for specific websites in a secure remote container?",
    options: [
      "Digital experience monitoring (DEM)",
      "Remote browser isolation (RBI)",
      "Sandboxing",
      "Virtual patching"
    ],
    answer: [1],
    explain: "Remote browser isolation (RBI) isolates browser sessions for specific websites or categories within a secure environment, safely rendering content in a remote container. DEM helps troubleshoot remote user connectivity with health check visibility."
  },
  {
    lesson: 16, type: "single",
    q: "Which statement about SSL inspection in FortiSASE SIA is true?",
    options: [
      "It requires an additional license",
      "FortiSASE provides native support for full SSL inspection at no additional cost",
      "Only certificate inspection is available",
      "SSL inspection is delegated to the edge FortiGate"
    ],
    answer: [1],
    explain: "FortiSASE provides native support for full SSL inspection at no additional cost, ensuring even encrypted traffic is fully protected. SIA redirects remote users' internet traffic to the closest FortiSASE POP using geolocation selection."
  },
  {
    lesson: 16, type: "single",
    q: "What are the two key elements of the Fortinet unified SASE solution?",
    options: [
      "FortiSASE for SSE and secure SD-WAN, both built on FortiOS",
      "FortiAnalyzer and FortiManager",
      "FortiWeb and FortiMail",
      "FortiSwitch and FortiAP"
    ],
    answer: [0],
    explain: "The Fortinet SASE solution comprises FortiSASE for SSE and secure SD-WAN, both built on the unified foundation of FortiOS — converging networking and security across a unified OS and agent, and extending FortiGuard security services to thin edge, secure edge, and remote users."
  }
);
