/* Lesson 07 — Certificate Operations */
window.QB = window.QB || [];
window.QB.push(
  {
    lesson: 7, type: "multi",
    q: "Which two are primary purposes of digital certificates? (Choose two.)",
    options: [
      "Authentication, using the CN or SAN field to identify the device",
      "Encryption and decryption using private and public key pairs",
      "Compressing SSL traffic",
      "Assigning IP addresses to endpoints"
    ],
    answer: [0, 1],
    explain: "Certificates serve three primary purposes: authentication (CN/SAN identify the entity), encryption/decryption (key pairs), and integrity (hashing to confirm the message hasn't changed). FortiGate supports the X.509v3 standard."
  },
  {
    lesson: 7, type: "multi",
    q: "Which two checks does FortiGate run before trusting a certificate? (Choose two.)",
    options: [
      "Checks the CRL locally to verify the certificate has not been revoked",
      "Verifies that the current date is between the Valid From and Valid To values",
      "Confirms the certificate was issued in the same country",
      "Verifies the certificate file is smaller than 10 KB"
    ],
    answer: [0, 1],
    explain: "FortiGate checks the CRL for revocation, reads the Issuer field to confirm it has the corresponding CA certificate, verifies the validity dates, and validates the signature on the certificate."
  },
  {
    lesson: 7, type: "single",
    q: "During certificate signature validation, what does FortiGate use to verify the digital signature?",
    options: [
      "The CA private key",
      "The CA public key and the same asymmetric algorithm the CA used",
      "The server's session key",
      "A FortiGuard query"
    ],
    answer: [1],
    explain: "FortiGate verifies the digital signature using the CA public key and the same asymmetric algorithm the CA used to sign the hash result. It then compares the fresh hash with the original hash — if identical, the integrity of the certificate is confirmed."
  },
  {
    lesson: 7, type: "single",
    q: "In SSL certificate inspection, how does FortiGate identify the website the user is visiting?",
    options: [
      "By decrypting the entire session",
      "By parsing the SNI from the client hello, or the Subject/SAN field of the server certificate if no SNI exists",
      "By reverse DNS lookup of the destination IP",
      "By inspecting the HTTP Host header"
    ],
    answer: [1],
    explain: "With SSL certificate inspection, FortiGate does not decrypt traffic. It parses the server name indication (SNI) from the client hello and validates it against the CN or SAN of the server certificate. If there is no SNI, it uses the Subject or SAN field of the certificate."
  },
  {
    lesson: 7, type: "single",
    q: "Which security features can be applied using SSL certificate inspection mode?",
    options: [
      "Antivirus and IPS",
      "Web filtering and application control only",
      "DLP and antispam",
      "All security profiles"
    ],
    answer: [1],
    explain: "The only security features you can apply using SSL certificate-inspection mode are web filtering and application control, because FortiGate can identify the site/application but cannot inspect the encrypted data flow. Antivirus or IPS require deep inspection."
  },
  {
    lesson: 7, type: "single",
    q: "How does full SSL inspection (deep inspection) work?",
    options: [
      "FortiGate forwards the original certificate unchanged",
      "FortiGate proxies the SSL connection, establishing two SSL sessions (client-to-FortiGate and FortiGate-to-server) so it can decrypt and inspect the payload",
      "FortiGate reads only the certificate fields",
      "FortiGate mirrors the traffic to FortiAnalyzer for offline decryption"
    ],
    answer: [1],
    explain: "With full SSL inspection, FortiGate proxies the SSL connection: two SSL sessions are established (client-to-FortiGate and FortiGate-to-server), allowing FortiGate to encrypt/decrypt with its own keys and fully inspect the data, then re-encrypt and forward it."
  },
  {
    lesson: 7, type: "single",
    q: "Which SSL/SSH inspection profile is applied by default when you create a new firewall policy?",
    options: ["certificate-inspection", "deep-inspection", "no-inspection", "custom-deep-inspection"],
    answer: [2],
    explain: "The no-inspection profile is applied by default, so encrypted traffic flows through uninspected. The predefined certificate-inspection and deep-inspection profiles are read-only; to adjust parameters, use custom-deep-inspection or create a new profile."
  },
  {
    lesson: 7, type: "single",
    q: "Why can enabling full SSL inspection break access to sites that use HSTS?",
    options: [
      "HSTS requires TLS 1.0",
      "Browsers using HSTS refuse to proceed when FortiGate presents its temporary certificate",
      "HSTS sites do not use certificates",
      "FortiGate cannot resolve HSTS domains"
    ],
    answer: [1],
    explain: "FortiGate inspects encrypted traffic by intercepting the server certificate and generating a temporary one. Browsers that use HTTP Strict Transport Security refuse to proceed after receiving the temporary certificate — one reason to exempt such sites from SSL inspection."
  },
  {
    lesson: 7, type: "multi",
    q: "Which two options exist to exempt traffic from full SSL inspection? (Choose two.)",
    options: [
      "Exempt by web category, such as Finance and Banking",
      "Enable Reputable websites, a FortiGuard-maintained allowlist of reputable domains",
      "Set the firewall policy action to DENY",
      "Disable ARP reply on the interface"
    ],
    answer: [0, 1],
    explain: "You can exempt sites by web category (e.g. Finance and Banking) or by address, or enable Reputable websites — a FortiGuard-maintained allowlist periodically downloaded to FortiGate. The predefined deep-inspection profiles already exclude Finance and Banking, Health and Wellness, and some FQDNs like google-play and skype."
  },
  {
    lesson: 7, type: "single",
    q: "With the Untrusted SSL certificates setting configured as Allow, what does FortiGate do when it detects an untrusted server certificate?",
    options: [
      "It blocks the connection outright",
      "It generates a temporary certificate signed by Fortinet_CA_Untrusted, so the browser shows a warning",
      "It generates a temporary certificate signed by Fortinet_CA_SSL",
      "It bypasses inspection for that session"
    ],
    answer: [1],
    explain: "With Allow, FortiGate generates a temporary certificate signed by the built-in Fortinet_CA_Untrusted certificate and sends it to the browser, which presents a warning. Trusted certificates get a temporary certificate signed by Fortinet_CA_SSL. Fortinet_CA_Untrusted must NOT be imported into browsers."
  },
  {
    lesson: 7, type: "single",
    q: "What does the Ignore setting for untrusted SSL certificates do?",
    options: [
      "Blocks all untrusted certificates",
      "Sends a temporary certificate signed by Fortinet_CA_SSL regardless of the certificate status, trusted or untrusted",
      "Skips SSL inspection entirely",
      "Prompts the user for a decision"
    ],
    answer: [1],
    explain: "When set to Ignore, FortiGate sends the browser a temporary certificate signed by Fortinet_CA_SSL regardless of whether the original server certificate was trusted or untrusted, and proceeds to establish the SSL sessions."
  },
  {
    lesson: 7, type: "multi",
    q: "Which two certificate extensions must the CA certificate used for full SSL inspection have? (Choose two.)",
    options: [
      "`cA` set to True",
      "`keyUsage` set to `keyCertSign`",
      "`extendedKeyUsage` set to serverAuth",
      "`basicConstraints` set to False"
    ],
    answer: [0, 1],
    explain: "To act as a CA and generate certificates on the fly, the certificate must have cA=True (identifies it as a CA certificate) and keyUsage=keyCertSign (the private key is permitted to sign certificates) — see RFC 5280 Basic Constraints."
  },
  {
    lesson: 7, type: "single",
    q: "When FortiGate protects an internal web server with inbound full SSL inspection, what must you configure?",
    options: [
      "Select Multiple Clients Connecting to Multiple Servers",
      "Select Protecting SSL Server, import the server key pair, and choose it in the Server Certificate field",
      "Enable certificate inspection only",
      "Enable Decrypted Traffic Mirror"
    ],
    answer: [1],
    explain: "For inbound inspection, select Protecting SSL Server, import the server key pair to FortiGate, and select the certificate in the Server Certificate field. FortiGate then acts as a surrogate web server toward the client and as a client toward the server. Outbound inspection uses Multiple Clients Connecting to Multiple Servers."
  },
  {
    lesson: 7, type: "single",
    q: "In an inbound SSL inspection profile with multiple server certificates, how does FortiGate select the certificate when the SNI does not match any CN in the list?",
    options: [
      "It drops the connection",
      "It selects the first server certificate in the list",
      "It generates a self-signed certificate",
      "It queries FortiGuard"
    ],
    answer: [1],
    explain: "FortiGate compares the SNI to the CN of the certificates in the profile. If a CN matches, that certificate is used. If the SNI does not match any CN, FortiGate selects the first server certificate in the list."
  },
  {
    lesson: 7, type: "single",
    q: "Dropbox stops working when full SSL inspection is enabled. What is the cause and the only solution?",
    options: [
      "DNS failure; restart the client",
      "Dropbox uses certificate pinning; the only solution is exempting the Dropbox domains from SSL inspection",
      "The Fortinet CA expired; renew it",
      "Dropbox requires TLS 1.0; downgrade the profile"
    ],
    answer: [1],
    explain: "Dropbox uses certificate pinning to ensure no SSL inspection is possible on user traffic. When full SSL inspection is enabled, the client can't establish a secure connection — the only fix is to exempt the domains Dropbox connects to from SSL inspection."
  },
  {
    lesson: 7, type: "single",
    q: "Is an SSL inspection profile alone enough to trigger a security inspection on encrypted traffic?",
    options: [
      "Yes, it inspects traffic on its own",
      "No — it must be combined with other security profiles such as Antivirus, Web Filter, Application Control, or IPS",
      "Yes, but only in proxy mode",
      "No — it also requires a DoS policy"
    ],
    answer: [1],
    explain: "An SSL inspection profile alone does not trigger a security inspection. You must combine it with other security profiles. For web filtering/DNS filtering/application control on HTTPS you need at least certificate inspection; for antivirus or IPS you should use deep inspection."
  },
  {
    lesson: 7, type: "single",
    q: "When using a certificate signed by a subordinate CA for SSL inspection, why don't you need to import the intermediate CA certificates into browsers?",
    options: [
      "Intermediate certificates are never needed",
      "FortiGate sends the chain of certificates to the browser during the SSL handshake",
      "Browsers download them from FortiGuard",
      "The root CA replaces them automatically"
    ],
    answer: [1],
    explain: "You must install the entire chain — from the SSL certificate to the root CA — on FortiGate, and the root CA on client browsers. Because FortiGate sends the chain of certificates to the browser during the SSL handshake, importing intermediate CA certificates into browsers is not required."
  },
  {
    lesson: 7, type: "single",
    q: "Which three options does FortiGate offer to import private certificates?",
    options: [
      "CSR generation, certificate + key file import, or PKCS#12 (PFX) file",
      "Only PKCS#12 files",
      "SCEP only",
      "Copy-paste of the PEM content only"
    ],
    answer: [0],
    explain: "FortiGate offers three options: generate a CSR (the key is generated and stored on FortiGate, then you import the CER file from the CA), import the certificate file plus the associated key, or load a PKCS#12 (PFX) file containing certificate and private key."
  },
  {
    lesson: 7, type: "single",
    q: "Which protocols can FortiGate use to keep CRLs updated automatically?",
    options: [
      "HTTP, LDAP, or SCEP",
      "FTP, SMB, or NFS",
      "SNMP, SSH, or Telnet",
      "OCSP only"
    ],
    answer: [0],
    explain: "The recommended method to keep the revoked certificate list up to date is loading CRLs through HTTP, LDAP, or SCEP. Alternatively you can import CRL files. The CRL section on the GUI is visible only after loading at least one CRL."
  },
  {
    lesson: 7, type: "single",
    q: "In the FortiGate certificate store, where do certificate signing requests (CSRs) appear?",
    options: [
      "In the Remote CA Certificate section",
      "In the Local Certificate section, with the status Pending",
      "In the CRL section",
      "They are not shown until signed"
    ],
    answer: [1],
    explain: "FortiGate shows CSRs in the Local Certificate section with status Pending. The Local CA Certificate section holds signing CAs (Fortinet_CA_SSL, Fortinet_CA_Untrusted by default); Remote CA holds imported non-signing CA certificates; the Source column shows Factory or User."
  }
);
