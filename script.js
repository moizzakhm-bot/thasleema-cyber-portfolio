/**
 * Thasleema Nasreen — Cybersecurity & SOC Portfolio JavaScript
 * Palette: Midnight Indigo & Celadon with Delicate Touches of Gold
 * Interactive SOC Terminal, Threat Sandbox Simulator, Architecture Blueprints, Modals & Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Scroll & Active Scrollspy
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scrollspy
    let currentId = '';
    const scrollPos = window.scrollY + 220;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Interactive Architecture Switcher
  const archTabs = document.querySelectorAll('.arch-tab-btn');
  const archCanvases = document.querySelectorAll('.diagram-canvas');
  const archTitle = document.getElementById('archTitle');
  const archDescription = document.getElementById('archDescription');

  const archData = {
    'wazuh-flow': {
      title: '1. Wazuh SIEM & File Integrity Monitoring (FIM) Data Pipeline',
      desc: 'Windows Endpoint runs Wazuh Agent with syscheck enabled. Cryptographic file hashes and Windows Event logs stream over encrypted TLS to Wazuh Manager on Ubuntu Server, which evaluates rules and triggers high-severity alerts in the Wazuh Dashboard.'
    },
    'vault-flow': {
      title: '2. HashiCorp Vault Dynamic PostgreSQL Credentials Workflow',
      desc: 'Application services authenticate with Vault via token or AppRole. Vault evaluates HCL access policies and dynamically provisions a short-lived PostgreSQL role (e.g. v-app-temp-49102) with strict 1-hour TTL and automated revocation upon expiry.'
    },
    'zero-trust': {
      title: '3. Zero-Trust Network Perimeter & Hardened Multi-Tier Architecture',
      desc: 'External traffic is filtered through strict ingress firewall boundaries. System administration is restricted to SSH key-authenticated Bastion jump boxes and WireGuard VPN tunnels, while databases and SIEM collectors reside in isolated private subnets.'
    }
  };

  archTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      archTabs.forEach(t => t.classList.remove('active'));
      archCanvases.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const target = tab.getAttribute('data-target');
      const activeCanvas = document.getElementById(`diagram-${target}`);
      if (activeCanvas) activeCanvas.classList.add('active');

      if (archData[target]) {
        archTitle.textContent = archData[target].title;
        archDescription.textContent = archData[target].desc;
      }
    });
  });

  // 3. Live Threat Detection & FIM Sandbox Simulator
  const simBtns = document.querySelectorAll('.sim-btn');
  const sandboxConsole = document.getElementById('sandboxConsole');
  const sandboxTitle = document.getElementById('sandboxTitle');
  const sandboxBadge = document.getElementById('sandboxBadge');

  const simOutputs = {
    'fim-modify': {
      title: 'Event Monitor • Wazuh FIM Alert Feed [Unauthorized Modification]',
      badge: 'ALERT LEVEL 7 (HIGH)',
      content: `
<div style="color: #ef4444; font-weight: bold; margin-bottom: 0.5rem;">[!] SECURITY ALERT: FILE INTEGRITY COMPROMISE DETECTED</div>
<span style="color: #94a3b8;">Timestamp:</span> 2026-11-30T13:40:12.842Z
<span style="color: #94a3b8;">Agent:</span> (001) - Windows-Endpoint-Prod (192.168.1.104)
<span style="color: #94a3b8;">Monitored Path:</span> C:\\monitored_directory\\critical_config.conf
<span style="color: #94a3b8;">Event Type:</span> Modified (syscheck)
<span style="color: #94a3b8;">Rule ID:</span> 550 (Severity Level 7)
<span style="color: #94a3b8;">Description:</span> Integrity checksum changed for monitored file.

<div style="background: rgba(10,14,28,0.7); padding: 0.75rem; border-radius: 6px; margin: 0.75rem 0; border: 1px solid rgba(244,63,94,0.35);">
  <span style="color: #8896ab;">Previous SHA256:</span> e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855<br>
  <span style="color: #9ec5ab;">New SHA256:</span>      9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08<br>
  <span style="color: #f3d47c;">Diff Indicator:</span>  Size changed (+128 bytes) | Ownership: NT AUTHORITY\\SYSTEM
</div>

<span style="color: #9ec5ab;">[✓] SOC Action:</span> Alert automatically dispatched to Wazuh Dashboard & ingested by correlation engine.
`
    },
    'vault-request': {
      title: 'Event Monitor • HashiCorp Vault Audit Log [Dynamic PostgreSQL Credential]',
      badge: 'AUTH SUCCESS & LEASE ISSUED',
      content: `
<div style="color: #d4af37; font-weight: bold; margin-bottom: 0.5rem;">[+] VAULT DYNAMIC LEASE GENERATED: POSTGRESQL ENGINE</div>
<span style="color: #94a3b8;">Timestamp:</span> 2026-11-30T13:40:15.119Z
<span style="color: #94a3b8;">Requester:</span> app-service-prod (Token: s.v3K891NmQx...)
<span style="color: #94a3b8;">Policy Validated:</span> app-db-readonly-policy (Access Granted)
<span style="color: #94a3b8;">Engine Path:</span> database/creds/readonly-role

<div style="background: rgba(10,14,28,0.7); padding: 0.75rem; border-radius: 6px; margin: 0.75rem 0; border: 1px solid rgba(212,175,55,0.35);">
  <span style="color: #9ec5ab;">Lease ID:</span>       database/creds/readonly-role/h19f8a29b8c0...<br>
  <span style="color: #c5e6d2;">Generated User:</span> v-token-app-pg-48192a<br>
  <span style="color: #f3d47c;">Ephemeral Pass:</span> 4k#8B9$mZ!2QpL9@<br>
  <span style="color: #818cf8;">Lease Duration:</span> 3600s (1 hour TTL - Renewable: false)
</div>

<span style="color: #9ec5ab;">[✓] Zero Trust:</span> No permanent database password stored in code. Credential automatically revokes in 3600s.
`
    },
    'fim-create': {
      title: 'Event Monitor • Wazuh FIM Alert Feed [Unauthorized Drop]',
      badge: 'ALERT LEVEL 7 (NEW FILE)',
      content: `
<div style="color: #d4af37; font-weight: bold; margin-bottom: 0.5rem;">[!] ANOMALY: UNIDENTIFIED BINARY DROPPED IN MONITORED DIRECTORY</div>
<span style="color: #94a3b8;">Timestamp:</span> 2026-11-30T13:40:19.401Z
<span style="color: #94a3b8;">Agent:</span> (001) - Windows-Endpoint-Prod (192.168.1.104)
<span style="color: #94a3b8;">Monitored Path:</span> C:\\monitored_directory\\unknown_payload.exe
<span style="color: #94a3b8;">Event Type:</span> Added (syscheck)
<span style="color: #94a3b8;">Rule ID:</span> 554 (Severity Level 7)
<span style="color: #94a3b8;">Description:</span> File added to the system directory.

<div style="background: rgba(10,14,28,0.7); padding: 0.75rem; border-radius: 6px; margin: 0.75rem 0; border: 1px solid rgba(212,175,55,0.35);">
  <span style="color: #8896ab;">File Size:</span>      42,896 bytes<br>
  <span style="color: #9ec5ab;">SHA256:</span>         7d4b2e847c50a312e09ff7b8d4c6792341209b5ac1542f8832a874b899d21c33<br>
  <span style="color: #ef4444;">Process Context:</span> Unknown parent process invocation via cmd.exe
</div>

<span style="color: #9ec5ab;">[✓] Mitigation:</span> Incident logged. Hash queued for reputation analysis against VirusTotal / threat intelligence.
`
    }
  };

  function renderSimulation(simKey) {
    const data = simOutputs[simKey];
    if (!data) return;
    sandboxTitle.textContent = data.title;
    sandboxBadge.textContent = data.badge;
    sandboxConsole.innerHTML = data.content;
  }

  simBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      simBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const simKey = btn.getAttribute('data-sim');
      renderSimulation(simKey);
    });
  });

  // Initial simulation render
  renderSimulation('fim-modify');

  // 4. Interactive SOC Security Terminal CLI
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const terminalScreen = document.getElementById('terminalScreen');
  const tchips = document.querySelectorAll('.tchip');

  const cliCommands = {
    'help': `
<div class="tline"><span class="t-celadon">Available SOC Commands:</span></div>
<div class="tline">  • <span class="t-command">skills</span>    : Display comprehensive 4-domain cybersecurity skill matrix</div>
<div class="tline">  • <span class="t-command">exp</span>       : View professional experience & internships (DevOps & AI/ML)</div>
<div class="tline">  • <span class="t-command">wazuh</span>     : View Wazuh SIEM server deployment & FIM configurations</div>
<div class="tline">  • <span class="t-command">vault</span>     : Inspect HashiCorp Vault dynamic database credentials setup</div>
<div class="tline">  • <span class="t-command">repos</span>     : List verified GitHub repositories for both cybersecurity projects</div>
<div class="tline">  • <span class="t-command">fim-test</span>  : Simulate a real-time unauthorized file tampering check</div>
<div class="tline">  • <span class="t-command">certs</span>     : View verified certifications (SC-900, IIT Kharagpur, Cloud Storage)</div>
<div class="tline">  • <span class="t-command">awards</span>    : View national hackathon Jury's Award & Google Cloud milestone</div>
<div class="tline">  • <span class="t-command">status</span>    : Check current employment availability & Dubai location</div>
<div class="tline">  • <span class="t-command">contact</span>   : View direct contact channels (Email, Phone, LinkedIn)</div>
<div class="tline">  • <span class="t-command">cv</span>        : Open and download verified Curriculum Vitae (PDF)</div>
<div class="tline">  • <span class="t-command">clear</span>     : Clear terminal console screen</div>
`,
    'skills': `
<div class="tline"><span class="t-celadon">[+] DEFENSIVE ARSENAL & TECHNICAL SKILLS MATRIX:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Programming & Scripting:</strong><br>&nbsp;&nbsp;&nbsp;➜ Python, SQL, Bash Scripting, PowerShell</div>
<div class="tline" style="margin-top:0.3rem;">2. <strong style="color:#ffffff;">Operating Systems & Networking:</strong><br>&nbsp;&nbsp;&nbsp;➜ Linux, Kali Linux, TCP/IP, DNS, SSL/TLS, IAM</div>
<div class="tline" style="margin-top:0.3rem;">3. <strong style="color:#ffffff;">Cybersecurity & SIEM Tools:</strong><br>&nbsp;&nbsp;&nbsp;➜ Wazuh, Splunk, Nmap, Wireshark, Metasploit Framework, Nikto</div>
<div class="tline" style="margin-top:0.3rem;">4. <strong style="color:#ffffff;">Cloud & Security Technologies:</strong><br>&nbsp;&nbsp;&nbsp;➜ Cloud Security, Microsoft Entra ID, HashiCorp Vault, OpenVAS</div>
`,
    'exp': `
<div class="tline"><span class="t-celadon">[+] PROFESSIONAL EXPERIENCE / INTERNSHIPS:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Devops Intern</strong> &bull; Pace Wisdom Solutions Private Limited (04/2026 &ndash; 07/2026 | Mangalore, India)</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Received mentorship from senior engineers while working across core DevOps and security tooling.</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Presented a demo on Nginx to the team, covering capabilities and use cases (reverse proxy, load balancing, static serving).</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Delivered multiple hands-on projects &mdash; foundational labs and simulated client infrastructure automation.</div>
<div class="tline" style="margin-top:0.4rem;">2. <strong style="color:#ffffff;">AI ML Intern</strong> &bull; Elevate Labs (01/2026 &ndash; 04/2026 | Bangalore, India)</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Implemented ML and deep learning models to solve problems through data-driven approaches.</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Worked with Python, and AI/ML technologies to build, train, test, and optimize solutions.</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Applied data preprocessing, model evaluation, and NLP techniques to improve model performance.</div>
`,
    'experience': `
<div class="tline"><span class="t-celadon">[+] PROFESSIONAL EXPERIENCE / INTERNSHIPS:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Devops Intern</strong> &bull; Pace Wisdom Solutions Private Limited (04/2026 &ndash; 07/2026 | Mangalore, India)</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Received mentorship from senior engineers while working across core DevOps and security tooling.</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Presented a demo on Nginx to the team, covering capabilities and use cases (reverse proxy, load balancing, static serving).</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Delivered multiple hands-on projects &mdash; foundational labs and simulated client infrastructure automation.</div>
<div class="tline" style="margin-top:0.4rem;">2. <strong style="color:#ffffff;">AI ML Intern</strong> &bull; Elevate Labs (01/2026 &ndash; 04/2026 | Bangalore, India)</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Implemented ML and deep learning models to solve problems through data-driven approaches.</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Worked with Python, and AI/ML technologies to build, train, test, and optimize solutions.</div>
<div class="tline">&nbsp;&nbsp;&nbsp;• Applied data preprocessing, model evaluation, and NLP techniques to improve model performance.</div>
`,
    'wazuh': `
<div class="tline"><span class="t-celadon">[+] WAZUH SIEM &ndash; REAL-TIME THREAT DETECTION & ENDPOINT SECURITY:</span></div>
<div class="tline">• Manager Node     : Ubuntu Server (Wazuh Manager 4.x + Wazuh Indexer)</div>
<div class="tline">• Agent Node       : Windows Endpoint (Wazuh Agent with syscheck active)</div>
<div class="tline">• Monitored Scope  : Real-time file integrity tracking on sensitive directories</div>
<div class="tline">• Checksum Hash    : SHA-256 and MD5 cryptographic baselines</div>
<div class="tline">• Alert Rules      : Rule ID 550 (Modified), Rule ID 554 (Added), Level 7 alerts</div>
<div class="tline">• Public Repo      : <a href="https://github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring/tree/main/wazuh-siem-file-integrity-monitoring" target="_blank" style="color:#9ec5ab;text-decoration:underline;">github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring</a></div>
`,
    'vault': `
<div class="tline"><span class="t-command">[+] CENTRALIZED SECRETS MANAGEMENT & DYNAMIC CREDENTIALS:</span></div>
<div class="tline">• Engine Type      : Dynamic Database Secrets Engine (PostgreSQL)</div>
<div class="tline">• Access Control   : HCL Access Control Lists (ACLs) & token-based policies</div>
<div class="tline">• Credential Scope : Ephemeral, short-lived PostgreSQL database roles generated on-demand</div>
<div class="tline">• TTL Expiration   : 1-hour lease duration with automated database role revocation upon expiry</div>
<div class="tline">• Security Impact  : Eliminates 100% of hardcoded passwords in application configurations & repos</div>
<div class="tline">• Public Repo      : <a href="https://github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault" target="_blank" style="color:#d4af37;text-decoration:underline;">github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault</a></div>
`,
    'repos': `
<div class="tline"><span class="t-celadon">[+] VERIFIED CYBERSECURITY GITHUB REPOSITORIES:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Wazuh SIEM &ndash; Real-Time Threat Detection & Endpoint Security Monitoring:</strong><br>&nbsp;&nbsp;&nbsp;➜ <a href="https://github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring/tree/main/wazuh-siem-file-integrity-monitoring" target="_blank" style="color:#9ec5ab;text-decoration:underline;">github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring</a></div>
<div class="tline" style="margin-top:0.4rem;">2. <strong style="color:#ffffff;">Centralized Secrets Management & Dynamic Credentials using Hashicorp Vault:</strong><br>&nbsp;&nbsp;&nbsp;➜ <a href="https://github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault" target="_blank" style="color:#d4af37;text-decoration:underline;">github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault</a></div>
`,
    'github': `
<div class="tline"><span class="t-celadon">[+] VERIFIED CYBERSECURITY GITHUB REPOSITORIES:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Wazuh SIEM &ndash; Real-Time Threat Detection & Endpoint Security Monitoring:</strong><br>&nbsp;&nbsp;&nbsp;➜ <a href="https://github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring/tree/main/wazuh-siem-file-integrity-monitoring" target="_blank" style="color:#9ec5ab;text-decoration:underline;">github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring</a></div>
<div class="tline" style="margin-top:0.4rem;">2. <strong style="color:#ffffff;">Centralized Secrets Management & Dynamic Credentials using Hashicorp Vault:</strong><br>&nbsp;&nbsp;&nbsp;➜ <a href="https://github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault" target="_blank" style="color:#d4af37;text-decoration:underline;">github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault</a></div>
`,
    'fim-test': `
<div class="tline"><span class="t-rose">[!] INITIATING SIMULATED FILE TAMPER TEST:</span></div>
<div class="tline">1. Target file updated: C:\\monitored_directory\\critical_config.conf</div>
<div class="tline">2. Wazuh Agent recalculates SHA256: 9f86d0... (Mismatch with baseline)</div>
<div class="tline">3. Event sent via TLS port 1514 to Ubuntu Wazuh Server</div>
<div class="tline">4. Triggering Rule ID 550 [Severity 7: Integrity checksum changed]</div>
<div class="tline"><span class="t-celadon">[✓] Alert indexed and dispatched to SOC Wazuh Dashboard.</span></div>
`,
    'certs': `
<div class="tline"><span class="t-command">[+] CERTIFICATIONS & TECHNICAL TRAINING:</span></div>
<div class="tline">• <strong style="color:#ffffff;">Microsoft SC-900:</strong> Security, Compliance, and Identity Fundamentals</div>
<div class="tline">• <strong style="color:#ffffff;">Cybersecurity Fundamentals:</strong> Foundational Security & Defense Training</div>
<div class="tline">• <strong style="color:#ffffff;">Cryptography and Network Security:</strong> IIT Kharagpur (AES, RSA, ECC, PKI, SHA-256)</div>
<div class="tline">• <strong style="color:#ffffff;">Create a Secure Data Lake on Cloud Storage:</strong> Cloud Storage IAM & Data Encryption</div>
`,
    'certifications': `
<div class="tline"><span class="t-command">[+] CERTIFICATIONS & TECHNICAL TRAINING:</span></div>
<div class="tline">• <strong style="color:#ffffff;">Microsoft SC-900:</strong> Security, Compliance, and Identity Fundamentals</div>
<div class="tline">• <strong style="color:#ffffff;">Cybersecurity Fundamentals:</strong> Foundational Security & Defense Training</div>
<div class="tline">• <strong style="color:#ffffff;">Cryptography and Network Security:</strong> IIT Kharagpur (AES, RSA, ECC, PKI, SHA-256)</div>
<div class="tline">• <strong style="color:#ffffff;">Create a Secure Data Lake on Cloud Storage:</strong> Cloud Storage IAM & Data Encryption</div>
`,
    'sc900': `
<div class="tline"><span class="t-command">[+] MICROSOFT CERTIFIED CREDENTIAL:</span></div>
<div class="tline">• Certification    : Microsoft Security, Compliance, and Identity Fundamentals (SC-900)</div>
<div class="tline">• Validation Areas : Zero Trust, Threat Protection, IAM & Microsoft Entra, Cloud Governance</div>
<div class="tline">• Status           : Active & Verified</div>
`,
    'awards': `
<div class="tline"><span class="t-celadon">[+] NATIONAL HONORS & AWARDS:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Jury's Award:</strong> Yenepoya Deemed to be University, Mangalore (Project OMEGA 2025, 24-hr national hackathon)</div>
<div class="tline">2. <strong style="color:#ffffff;">Arcade Trooper Milestone:</strong> Google Cloud Arcade Facilitator Program</div>
`,
    'honors': `
<div class="tline"><span class="t-celadon">[+] NATIONAL HONORS & AWARDS:</span></div>
<div class="tline">1. <strong style="color:#ffffff;">Jury's Award:</strong> Yenepoya Deemed to be University, Mangalore (Project OMEGA 2025, 24-hr national hackathon)</div>
<div class="tline">2. <strong style="color:#ffffff;">Arcade Trooper Milestone:</strong> Google Cloud Arcade Facilitator Program</div>
`,
    'status': `
<div class="tline"><span class="t-celadon">[*] CANDIDATE STATUS & PROFILE:</span></div>
<div class="tline">• Candidate        : Thasleema Nasreen (CyberSecurity Analyst Level 1)</div>
<div class="tline">• Location         : Dubai, United Arab Emirates (Available Immediately)</div>
<div class="tline">• Education        : B.E. Computer Science (IoT & Cyber Security) - CGPA 8.15</div>
<div class="tline">• Certifications   : Microsoft SC-900, Cybersecurity Fundamentals, IIT Kharagpur Cryptography</div>
<div class="tline">• Target Roles     : SOC Analyst, Cybersecurity Analyst, Security Operations Engineer</div>
`,
    'contact': `
<div class="tline"><span class="t-celadon">[*] DIRECT CONTACT CHANNELS:</span></div>
<div class="tline">• Email            : <a href="mailto:thasleemanasreen19@gmail.com" style="color:#9ec5ab;">thasleemanasreen19@gmail.com</a></div>
<div class="tline">• Phone / WhatsApp : <a href="tel:+971558702460" style="color:#9ec5ab;">+971 558702460</a></div>
<div class="tline">• LinkedIn         : <a href="https://www.linkedin.com/in/thasleema-nasreen-508a49288" target="_blank" style="color:#9ec5ab;">linkedin.com/in/thasleema-nasreen-508a49288</a></div>
<div class="tline">• GitHub           : <a href="https://github.com/Thasleema-Nasreen" target="_blank" style="color:#9ec5ab;">github.com/Thasleema-Nasreen</a></div>
`,
    'cv': `
<div class="tline"><span class="t-celadon">[+] Triggering CV Preview...</span></div>
`
  };

  function executeCliCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Echo command
    const echoLine = document.createElement('div');
    echoLine.className = 'tline';
    echoLine.innerHTML = `<span class="t-prompt">thasleema@sec-ops:~$</span> <span style="color:#ffffff;">${escapeHtml(cmd)}</span>`;
    terminalOutput.appendChild(echoLine);

    if (cmd === 'clear') {
      terminalOutput.innerHTML = '';
      return;
    }

    if (cmd === 'cv') {
      openResumeModal();
    }

    if (cliCommands[cmd]) {
      const responseLine = document.createElement('div');
      responseLine.innerHTML = cliCommands[cmd];
      terminalOutput.appendChild(responseLine);
    } else {
      const errorLine = document.createElement('div');
      errorLine.className = 'tline';
      errorLine.innerHTML = `<span class="t-rose">command not found: ${escapeHtml(cmd)}</span>. Type <span class="t-command">help</span> for available commands.`;
      terminalOutput.appendChild(errorLine);
    }

    // Scroll to bottom
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value;
        terminalInput.value = '';
        executeCliCommand(cmd);
      }
    });
  }

  // Quick Chips
  tchips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) executeCliCommand(cmd);
    });
  });

  // 5. Project Deep-Dive Modal
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalBody = document.getElementById('modalBody');
  const inspectBtns = document.querySelectorAll('.inspect-project-btn');

  const projectDetails = {
    'wazuh': {
      title: 'Wazuh SIEM – Real-Time Threat Detection & Endpoint Security Monitoring',
      subtitle: 'SOC Operations • Endpoint Threat Monitoring • Real-Time File Integrity Monitoring (FIM)',
      html: `
<div style="margin-bottom: 1.5rem;">
  <span class="pill pill-cyan" style="margin-bottom: 0.5rem;">SOC Implementation</span>
  <h2 style="font-size: 1.75rem; font-weight: 800; color: #fff; margin-bottom: 0.5rem;">Wazuh SIEM &ndash; Real-Time Threat Detection &amp; Endpoint Security Monitoring</h2>
  <div style="font-family: var(--font-mono); font-size: 0.85rem; color: #9ec5ab;">Ubuntu Server SIEM Hub &bull; Windows Endpoint Agent &bull; Real-Time FIM</div>
</div>

<p style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.7; margin-bottom: 1.5rem;">
  This project establishes an enterprise-grade threat monitoring foundation using <strong>Wazuh SIEM</strong>. The architecture decouples data ingestion and threat correlation by running a dedicated Wazuh Manager on an Ubuntu Server while actively monitoring Windows endpoints using the Wazuh Agent.
</p>

<div style="background: rgba(10,14,28,0.6); border: 1px solid rgba(158,197,171,0.25); border-radius: 12px; padding: 1.5rem; margin-bottom: 1.75rem;">
  <h4 style="color: #9ec5ab; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">Key Architecture Deliverables:</h4>
  <ul style="list-style: none; color: #94a3b8; font-size: 0.9rem; line-height: 1.7;">
    <li style="margin-bottom: 0.5rem;"><strong style="color: #fff;">1. Centralized Wazuh Manager Deployment:</strong> Installed and configured Wazuh SIEM components (Wazuh Server, Filebeat, and Wazuh Indexer) on Ubuntu Server to serve as the unified security analysis cluster.</li>
    <li style="margin-bottom: 0.5rem;"><strong style="color: #fff;">2. Windows Endpoint Integration:</strong> Enrolled a Windows workstation endpoint using the Wazuh Agent over encrypted TLS (Port 1514). Integrated Windows Event Channels and Sysmon logs to detect malicious process spawns and suspicious network sockets.</li>
    <li style="margin-bottom: 0.5rem;"><strong style="color: #fff;">3. Real-Time File Integrity Monitoring (FIM):</strong> Enabled Wazuh's <code>syscheck</code> module configured with real-time auditing on targeted directories. Configured cryptographic checksum verification (SHA-256 and MD5) to immediately detect and flag unauthorized file creation, modification, or deletion.</li>
  </ul>
</div>

<div style="margin-bottom: 1.75rem;">
  <h4 style="color: #fff; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">Configuration Snippet (ossec.conf FIM Block):</h4>
  <pre style="background: #070a16; border: 1px solid rgba(158,197,171,0.18); border-radius: 8px; padding: 1rem; color: #c5e6d2; font-family: var(--font-mono); font-size: 0.8rem; overflow-x: auto;">
&lt;!-- File Integrity Monitoring Configuration --&gt;
&lt;syscheck&gt;
  &lt;disabled&gt;no&lt;/disabled&gt;
  &lt;frequency&gt;300&lt;/frequency&gt;
  &lt;scan_on_start&gt;yes&lt;/scan_on_start&gt;

  &lt;!-- Monitored Directory with Real-time & Checksums --&gt;
  &lt;directories realtime="yes" check_all="yes" report_changes="yes"&gt;
    C:\\monitored_directory
  &lt;/directories&gt;
  
  &lt;!-- Alert Rules: Rule 550 (Modifications), Rule 554 (Additions) --&gt;
&lt;/syscheck&gt;
  </pre>
</div>

<div style="background: rgba(158,197,171,0.08); border-left: 3px solid #9ec5ab; padding: 1rem 1.25rem; border-radius: 0 8px 8px 0; margin-bottom: 2rem;">
  <strong style="color: #9ec5ab;">Threat Hunting Outcome:</strong>
  <p style="color: #cbd5e1; font-size: 0.88rem; margin-top: 0.25rem;">
    Simulated attacks (tampering with configuration files and dropping malicious batch scripts) instantly generated high-severity alerts (Level 7) in the Wazuh Dashboard, providing forensic details such as user SID, file hash diffs, and exact timestamps.
  </p>
</div>

<div style="display: flex; gap: 1rem; flex-wrap: wrap;">
  <a href="https://github.com/Thasleema-Nasreen/Wazuh-SIEM-Endpoint-Threat-Monitoring/tree/main/wazuh-siem-file-integrity-monitoring" target="_blank" rel="noopener noreferrer" class="btn btn-cyber-primary">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
    <span>Explore GitHub Repository &rarr;</span>
  </a>
</div>
`
    },
    'vault': {
      title: 'Centralized Secrets Management & Dynamic Credentials using Hashicorp Vault',
      subtitle: 'DevSecOps • HashiCorp Vault • Dynamic Database Credentials • Zero Trust Architecture',
      html: `
<div style="margin-bottom: 1.5rem;">
  <span class="pill pill-gold" style="margin-bottom: 0.5rem;">DevSecOps &amp; Secrets Governance</span>
  <h2 style="font-size: 1.75rem; font-weight: 800; color: #fff; margin-bottom: 0.5rem;">Centralized Secrets Management &amp; Dynamic Credentials using Hashicorp Vault</h2>
  <div style="font-family: var(--font-mono); font-size: 0.85rem; color: #d4af37;">HashiCorp Vault &bull; PostgreSQL Secrets Engine &bull; Ephemeral Leases &bull; Automated Revocation</div>
</div>

<p style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.7; margin-bottom: 1.5rem;">
  This project eliminates the widespread vulnerability of static credentials hardcoded in application configuration files, environment variables, and Git repositories. By deploying <strong>HashiCorp Vault</strong> as a centralized secrets broker, applications authenticate to dynamically generate temporary, least-privilege PostgreSQL database credentials that automatically expire and self-revoke.
</p>

<div style="background: rgba(10,14,28,0.6); border: 1px solid rgba(212,175,55,0.28); border-radius: 12px; padding: 1.5rem; margin-bottom: 1.75rem;">
  <h4 style="color: #d4af37; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">Core Architecture Deliverables:</h4>
  <ul style="list-style: none; color: #94a3b8; font-size: 0.9rem; line-height: 1.7;">
    <li style="margin-bottom: 0.6rem;"><strong style="color: #fff;">1. Centralized HashiCorp Vault Server:</strong> Deployed and configured a secure Vault instance on Ubuntu Server to manage secrets lifecycles, enforce encryption-in-transit, and maintain an immutable security audit trail.</li>
    <li style="margin-bottom: 0.6rem;"><strong style="color: #fff;">2. Granular HCL Access Control Policies:</strong> Implemented token-based authentication and strict HCL Access Control Lists (ACLs) enforcing the Principle of Least Privilege (PoLP). Applications only receive access to their specific secret namespaces.</li>
    <li style="margin-bottom: 0.6rem;"><strong style="color: #fff;">3. Dynamic PostgreSQL Secrets Engine:</strong> Connected Vault to PostgreSQL via an administrative connection, enabling Vault to provision on-demand, unique user accounts per application instance with a strictly enforced 1-hour Time-to-Live (TTL).</li>
    <li style="margin-bottom: 0.6rem;"><strong style="color: #fff;">4. Automated Lifecycle &amp; Role Revocation:</strong> When a credential lease expires without renewal, Vault connects to PostgreSQL, terminates active sessions, and drops the temporary database role, preventing credential reuse.</li>
  </ul>
</div>

<div style="margin-bottom: 1.75rem;">
  <h4 style="color: #fff; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">Implementation Workflow &amp; Configuration:</h4>
  <pre style="background: #070a16; border: 1px solid rgba(212,175,55,0.2); border-radius: 8px; padding: 1.15rem; color: #f3d47c; font-family: var(--font-mono); font-size: 0.8rem; overflow-x: auto; line-height: 1.6;">
# 1. Enable Vault Database Secrets Engine
vault secrets enable database

# 2. Configure Administrative Connection to PostgreSQL
vault write database/config/postgresql \\
    plugin_name=postgresql-database-plugin \\
    connection_url="postgresql://{{username}}:{{password}}@localhost:5432/app_production?sslmode=disable" \\
    allowed_roles="readonly-role,readwrite-role" \\
    username="vaultadmin" \\
    password="VaultAdminStrongPassword!"

# 3. Define Dynamic Role with Templated SQL Creation & TTL
vault write database/roles/readonly-role \\
    db_name=postgresql \\
    creation_statements="CREATE ROLE \\"{{name}}\\" WITH LOGIN PASSWORD '{{password}}' VALID UNTIL '{{expiration}}'; \\
    GRANT SELECT ON ALL TABLES IN SCHEMA public TO \\"{{name}}\\";" \\
    default_ttl="1h" \\
    max_ttl="24h"

# 4. Generate On-Demand Dynamic Database Credentials
vault read database/creds/readonly-role
# Output:
#   lease_id: database/creds/readonly-role/h19f8a29b8c0...
#   lease_duration: 3600s (1h)
#   username: v-token-app-pg-48192a
#   password: 4k#8B9$mZ!2QpL9@
  </pre>
</div>

<div style="background: rgba(212,175,55,0.08); border-left: 3px solid #d4af37; padding: 1rem 1.25rem; border-radius: 0 8px 8px 0; margin-bottom: 2rem;">
  <strong style="color: #d4af37;">Zero-Trust Security Posture:</strong>
  <p style="color: #cbd5e1; font-size: 0.88rem; margin-top: 0.25rem;">
    Because credentials are dynamically generated per session and automatically revoked upon TTL expiration, even if an attacker compromises server memory or reads configuration logs, the captured credentials will have already been purged from the database engine.
  </p>
</div>

<div style="display: flex; gap: 1rem; flex-wrap: wrap;">
  <a href="https://github.com/Thasleema-Nasreen/Centralized-Secrets-Management-Dynamic-Credentials-using-Hashicorp-Vault" target="_blank" rel="noopener noreferrer" class="btn btn-cyber-primary">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
    <span>Explore GitHub Repository &rarr;</span>
  </a>
</div>
`
    }
  };

  function openProjectModal(key) {
    if (!projectDetails[key]) return;
    modalBody.innerHTML = projectDetails[key].html;
    projectModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  inspectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pKey = btn.getAttribute('data-project');
      openProjectModal(pKey);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // 6. Resume / CV Modal
  const resumeModal = document.getElementById('resumeModal');
  const resumeCloseBtn = document.getElementById('resumeModalCloseBtn');
  const openResumeBtns = document.querySelectorAll('.open-resume-btn');

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  });

  if (resumeCloseBtn) {
    resumeCloseBtn.addEventListener('click', closeResumeModal);
  }
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeResumeModal();
    }
  });

  // 7. Toast Notification Utility
  const cyberToast = document.getElementById('cyberToast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  function showToast(message) {
    if (!cyberToast || !toastText) return;
    toastText.textContent = message;
    cyberToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      cyberToast.classList.remove('show');
    }, 3500);
  }

  // 8. Clipboard Copy Buttons
  const copyButtons = document.querySelectorAll('.copy-channel-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
        }).catch(() => {
          showToast(`Selected: ${textToCopy}`);
        });
      }
    });
  });

  // 9. Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value;
      const email = document.getElementById('senderEmail').value;
      const subject = document.getElementById('messageSubject').value;
      const message = document.getElementById('messageBody').value;

      showToast(`Thank you, ${name}! Your security message has been dispatched.`);
      
      // Construct mailto fallback
      const mailtoUrl = `mailto:thasleemanasreen19@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 1000);

      contactForm.reset();
    });
  }

  // Escape HTML helper
  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
});
