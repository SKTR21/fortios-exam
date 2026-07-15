/* Lesson 15 — FortiGate in the Cloud */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 15, type: "single",
    q: "According to the 2023 Cloud Security Report cited in the study guide, what is deemed the number one threat in the public cloud?",
    options: [
      "DDoS attacks",
      "Misconfigurations of the public cloud",
      "Insider threats",
      "Zero-day exploits"
    ],
    answer: [1],
    explain: "More than 51% of surveyed cybersecurity professionals deem misconfigurations of the public cloud the number one threat, followed by malware, insecure interfaces and APIs, and exfiltration of sensitive data."
  },
  {
    lesson: 15, type: "single",
    q: "Which Fortinet cloud security solution category applies to SaaS applications?",
    options: [
      "Secure connectivity (IaaS)",
      "Visibility and control only",
      "Web application firewall",
      "IPsec tunneling"
    ],
    answer: [1],
    explain: "Fortinet provides secure connectivity for IaaS but not for SaaS — you cannot create an IPsec tunnel or WAF to a SaaS application like Dropbox. For SaaS, Fortinet can provide only visibility and control."
  },
  {
    lesson: 15, type: "single",
    q: "Which statement describes the relationship between the Fortinet cloud security solution and native cloud vendor security?",
    options: [
      "It replaces the cloud vendor's native security",
      "It is an added layer that provides greater control, visibility, and optimized protection beyond native options",
      "It disables the vendor's security groups",
      "It only works when native security is turned off"
    ],
    answer: [1],
    explain: "The Fortinet cloud security solution is not a replacement for existing cloud vendor security, but an added layer that provides greater control, visibility, and optimized protection beyond the native options."
  },
  {
    lesson: 15, type: "multi",
    q: "Which two are FortiGate VM licensing models? (Choose two.)",
    options: [
      "Pay-as-you-go (PAYG) and bring your own license (BYOL)",
      "FortiFlex, a prepaid enterprise license tracked through the FortiCloud portal with a point-based system",
      "GPL open-source licensing",
      "Per-user subscription only"
    ],
    answer: [0, 1],
    explain: "The main licensing models are PAYG, BYOL, and FortiFlex. FortiFlex is a prepaid enterprise license for Fortinet VM use, trackable through the FortiCloud portal, with resource consumption calculated using a point-based system."
  },
  {
    lesson: 15, type: "single",
    q: "Which features does FortiGate VM for AWS deliver that are not included by default in AWS native services?",
    options: [
      "Object storage and DNS",
      "VPN topologies like full/partial mesh, SD-WAN, and extended dynamic routing",
      "Elastic IP addresses",
      "Auto-scaling groups"
    ],
    answer: [1],
    explain: "FortiGate for AWS delivers critical features not included by default in AWS native services, such as additional IPsec topologies (full mesh and partial mesh), SD-WAN (which AWS does not natively provide), and extended dynamic routing capabilities."
  },
  {
    lesson: 15, type: "single",
    q: "What is the AWS equivalent of the Azure Virtual Network (VNet)?",
    options: [
      "Amazon EC2",
      "Amazon Virtual Private Cloud (VPC)",
      "AWS Internet Gateway",
      "AWS Gateway Load Balancer"
    ],
    answer: [1],
    explain: "Amazon VPC is a customizable, isolated network environment within AWS — the Azure VNet is its equivalent, the fundamental building block of Azure networking that securely connects Azure resources to each other."
  },
  {
    lesson: 15, type: "single",
    q: "What is FortiGate CNF?",
    options: [
      "A hardware appliance for cloud datacenters",
      "A firewall-as-a-service (FWaaS) that removes the need to configure, provision, or maintain firewall software infrastructure",
      "A container image of FortiOS",
      "A FortiManager add-on"
    ],
    answer: [1],
    explain: "FortiGate CNF (Cloud-Native Firewall) is a FWaaS that reduces network security operations workloads: enterprises no longer need to configure, provision, or maintain firewall software infrastructure. It leverages FortiOS for availability, scalability, and ease of use."
  },
  {
    lesson: 15, type: "single",
    q: "How does FortiGate CNF simplify security delivery across an AWS or Azure region?",
    options: [
      "By deploying one firewall per availability zone",
      "By using a single CNF instance to secure an entire region, protecting multiple accounts, subnets, VPCs, and availability zones",
      "By disabling inter-VPC traffic",
      "By requiring FortiManager"
    ],
    answer: [1],
    explain: "A single FortiGate CNF instance can secure an entire AWS or Azure region — protecting multiple accounts, subnets, VPCs, and availability zones — consolidating security and avoiding per-zone costs. It integrates natively with the AWS Gateway Load Balancer."
  },
  {
    lesson: 15, type: "single",
    q: "In an AWS deployment with FortiGate CNF, what role does the GWLB endpoint (GWLBe) play?",
    options: [
      "It provides DNS resolution for the VPC",
      "It is referenced in AWS route tables to forward traffic to FortiGate CNF for inspection before going to the internet",
      "It stores VPC flow logs",
      "It replaces the internet gateway"
    ],
    answer: [1],
    explain: "The GWLB deploys a GWLBe that is referenced in AWS route tables: instead of routing traffic directly to the internet gateway, traffic is forwarded through the GWLBe to FortiGate (or FortiGate CNF) first, inspected, sent back to the GWLBe if not blocked, and then out through the internet gateway."
  },
  {
    lesson: 15, type: "single",
    q: "When should you choose FortiGate VM over FortiGate CNF?",
    options: [
      "When you only need NGFW functionality",
      "When you require additional features such as VPN, SD-WAN, or NAT functionality",
      "When ease of management is the top priority",
      "When you want zero operations overhead"
    ],
    answer: [1],
    explain: "FortiGate CNF is preferred when the primary requirement is NGFW functionality with ease of management and scalability. If you require additional features such as VPN, SD-WAN, or NAT functionality, choose FortiGate VM."
  },
  {
    lesson: 15, type: "multi",
    q: "Which two threats does FortiGate CNF outbound traffic inspection protect against? (Choose two.)",
    options: [
      "Command and control (C&C) server communication from compromised workloads",
      "Data exfiltration to unauthorized systems",
      "Physical theft of servers",
      "DNS server hardware failures"
    ],
    answer: [0, 1],
    explain: "A primary use case for FortiGate CNF is outbound traffic inspection, protecting against malware downloads, data exfiltration, C&C communication, cryptomining connections, and compliance violations (communication with restricted countries or entities)."
  },
  {
    lesson: 15, type: "single",
    q: "Which statement about FortiGate CNF instances is true?",
    options: [
      "One instance is shared among multiple customers",
      "An instance is dedicated to one customer but can connect to multiple VPCs, accounts, and availability zones",
      "Each VPC requires its own instance",
      "Instances can only be deployed on-premises"
    ],
    answer: [1],
    explain: "A FortiGate CNF instance is dedicated to one customer; however, it can connect to multiple VPCs, accounts, and availability zones. It is available on the cloud vendor marketplace and deployed in a separate subnet with a cloud load balancer."
  },
  {
    lesson: 15, type: "single",
    q: "What are the main steps to set up FortiGate CNF?",
    options: [
      "Install FortiOS on an EC2 instance and license it",
      "Associate your cloud account (with a read-only access template), create a CNF instance selecting the region, and deploy a load balancer endpoint in your cloud account",
      "Deploy a FortiManager first, then the CNF",
      "Open a support ticket with the cloud vendor"
    ],
    answer: [1],
    explain: "From the FortiGate CNF console (via FortiCloud after subscribing on the marketplace): 1) associate your AWS/Azure account and launch the template granting read-only access, 2) create a CNF instance with a name and cloud region (up to ten minutes), 3) deploy a load balancer endpoint in your cloud account to protect workloads."
  },
  {
    lesson: 15, type: "single",
    q: "In the Azure workflow for FortiGate CNF, where does the traffic exit after inspection if it is not blocked?",
    options: [
      "Through the AWS internet gateway",
      "Through the Azure NAT Gateway",
      "Through an ExpressRoute circuit",
      "Through the Azure Bastion host"
    ],
    answer: [1],
    explain: "In Azure: the GWLB is connected to an existing load balancer or public IP, traffic is forwarded to the customer's dedicated CNF instance, policies are enforced, unblocked traffic returns to the GWLB and passes out through the Azure NAT Gateway."
  },
  {
    lesson: 15, type: "single",
    q: "Besides policy management, what else can you do from the FortiGate CNF console?",
    options: [
      "Create a load balancer and distribute logs from CNF instances to a customer syslog server or FortiAnalyzer",
      "Manage on-premises FortiSwitch devices",
      "Configure FortiToken licenses",
      "Run packet captures on cloud workloads"
    ],
    answer: [0],
    explain: "The FortiGate CNF console is the primary management interface for creating CNFs, defining and deploying policies, and onboarding cloud accounts. You can also create a load balancer and distribute logs from CNF instances to a customer syslog server or FortiAnalyzer."
  }
);
