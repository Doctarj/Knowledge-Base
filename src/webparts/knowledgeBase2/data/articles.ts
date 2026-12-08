// Knowledge Base articles: internal policies, security procedures, patching & maintenance, client templates.
// Sourced from team emails (see each article's source and updated date). Rendered with the client DocBlock renderer.
import type { DocBlock } from './types';

export type ArticleSection = 'policies' | 'security' | 'patching' | 'templates';

export interface KbArticle {
  id: string;
  section: ArticleSection;
  icon: string;
  title: string;
  summary: string;
  source: string;
  updated: string;
  blocks: DocBlock[];
}

export const ARTICLES: KbArticle[] = [
 {
  "id": "account-request-authorization",
  "section": "policies",
  "icon": "🪪",
  "title": "Account Request Authorization & Verification",
  "summary": "Who may request account creation, changes or termination, and what we never hand out.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-11-24",
  "blocks": [
   {
    "type": "note",
    "text": "Applies to every request to create, modify, disable or terminate a user account at any club. See also the mandatory SOP \"Security-Sensitive Service Requests\"."
   },
   {
    "type": "sub",
    "text": "Who can request"
   },
   {
    "type": "p",
    "text": "As a rule, only people in positions of authority: department managers, HR, financial controllers, General Managers or CEOs."
   },
   {
    "type": "p",
    "text": "Some clubs have designated individuals who are the only people allowed to submit these requests, whatever another employee’s position. Check the account authorization reference spreadsheet in TechTeamDocs before acting, and add new instructions to it when a club gives them."
   },
   {
    "type": "sub",
    "text": "Rules"
   },
   {
    "type": "list",
    "items": [
     "Verify the requester’s authority. Working at the club does not make someone authorized.",
     "Check the club’s specific authorization requirements (designated approvers).",
     "Never disclose account credentials to unauthorized people. Being allowed to request a termination does not allow someone to receive the account’s password or its contents.",
     "An employee being terminated does not mean anyone at the club can authorize changes to their account. Follow the chain of authority.",
     "When in doubt, verify first: contact an authorized manager or designated representative through a trusted channel.",
     "Document the request in the ticket: who requested it, who approved it, and what was done."
    ]
   },
   {
    "type": "sub",
    "text": "Why: a real incident"
   },
   {
    "type": "p",
    "text": "At Royal Glenora Club a junior staff member asked us to disable a terminated employee’s account. We did it and also gave the junior employee the account’s new password. The request may have been legitimate, but the person had no authority to receive those credentials. This exposes clients to security, privacy, legal and HR risk."
   }
  ]
 },
 {
  "id": "client-authorized-approvers",
  "section": "policies",
  "icon": "✅",
  "title": "Client-Specific Authorized Approvers",
  "summary": "Clubs where only named people may approve VPN, geoblock or account changes.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-10-01",
  "blocks": [
   {
    "type": "p",
    "text": "Some clubs have asked that certain changes are approved only by named people. Hold the change and ask for approval if a request comes from anyone else."
   },
   {
    "type": "table",
    "rows": [
     [
      "Club",
      "Change type",
      "Authorized approvers",
      "Since"
     ],
     [
      "Boulevard Club (BOU)",
      "VPN access, geoblock exclusions",
      "Greg MacNiel, Paul Morrell, Alena Miatlushka",
      "2026-10-01"
     ]
    ]
   },
   {
    "type": "note",
    "text": "The full and current list is the account authorization reference spreadsheet in TechTeamDocs. Add new clubs here and there when a club gives new instructions."
   }
  ]
 },
 {
  "id": "phone-etiquette",
  "section": "policies",
  "icon": "📞",
  "title": "Professional Phone Etiquette",
  "summary": "How we greet clients on the phone.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-11-20",
  "blocks": [
   {
    "type": "p",
    "text": "Call Intelligence is enabled, so phone interactions are reviewed. Be friendly, but not overly casual: our clients should feel professionalism from the first words."
   },
   {
    "type": "sub",
    "text": "Do not use"
   },
   {
    "type": "list",
    "items": [
     "\"Hey\", \"Yo\", \"Howdy\", \"What’s up\" or similar informal greetings."
    ]
   },
   {
    "type": "sub",
    "text": "Use instead"
   },
   {
    "type": "indent",
    "text": "\"Good morning, this is [Technician Name] from Club Support. How can I help you today?\"\n\"Good afternoon, this is [Technician Name] calling from Club Support. How are you doing today?\""
   },
   {
    "type": "p",
    "text": "Conversations don’t need to be robotic. Keep the friendly relationships, but remember that how we speak reflects on Club Support."
   }
  ]
 },
 {
  "id": "server-outage-alerts",
  "section": "policies",
  "icon": "🚨",
  "title": "Server Outage Alerts in CSMS",
  "summary": "Everyone owns outage alerts: sound on, investigate, tell the team.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-10-20",
  "blocks": [
   {
    "type": "p",
    "text": "Many CSMS server outage alerts recently were false positives caused by the Atera agent. Investigate every alert anyway; do not assume someone else is on it."
   },
   {
    "type": "list",
    "items": [
     "Enable sound notifications for CSMS in your browser and keep them on for your whole shift.",
     "Take ownership: if an alert is not acknowledged or investigated, look into it yourself.",
     "Tell the team when you are investigating an outage, so effort is not duplicated and nothing is left unattended.",
     "Do not dismiss an alert as a false positive until you have verified the server is online and working."
    ]
   }
  ]
 },
 {
  "id": "geo-exclusions",
  "section": "policies",
  "icon": "🌍",
  "title": "Geo-Exclusion Requests",
  "summary": "Schedule exclusions in Entra PIM as soon as the request arrives, and record them in CSMS.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-10-06",
  "blocks": [
   {
    "type": "p",
    "text": "Missed or late geo-exclusions have caused friction with club GMs who arrived abroad without access. Pre-schedule exclusions as soon as a request comes in."
   },
   {
    "type": "step",
    "num": 1,
    "text": "Create the geo-exclusion in Entra through PIM management right away, for the travel dates requested."
   },
   {
    "type": "step",
    "num": 2,
    "text": "If you are still waiting for details (for example the return date), create it for one week anyway, then extend or shorten it once the client replies."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Record the exclusion in CSMS immediately after setting it up. Both steps are done together."
   },
   {
    "type": "note",
    "text": "Geo-exclusion and VPN changes at Boulevard Club need approval from a named approver. See \"Client-Specific Authorized Approvers\"."
   }
  ]
 },
 {
  "id": "license-requests",
  "section": "policies",
  "icon": "📜",
  "title": "License Requests",
  "summary": "All license changes go through licenses@clubsupportinc.com so billing in Stellr stays correct.",
  "source": "Daria Kochetkova, Administrative Assistant / Bookkeeper",
  "updated": "2026-10-13",
  "blocks": [
   {
    "type": "p",
    "text": "Clients are billed from Stellr. If a change is made in a User List but not reflected in Stellr, the client gets invoiced incorrectly. Send every license request to licenses@clubsupportinc.com."
   },
   {
    "type": "sub",
    "text": "Each request must include"
   },
   {
    "type": "step",
    "num": 1,
    "text": "What the request is for: add or remove license(s)."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Whether it is a Monthly or Yearly commitment."
   },
   {
    "type": "step",
    "num": 3,
    "text": "How the request came in: email, phone or Atera ticket."
   },
   {
    "type": "sub",
    "text": "After the change"
   },
   {
    "type": "p",
    "text": "Whoever updates Stellr marks the request in the licenses@clubsupportinc.com mailbox (check mark) once Stellr is changed."
   }
  ]
 },
 {
  "id": "m365-account-compromise",
  "section": "security",
  "icon": "🕵️",
  "title": "Microsoft 365: Suspected Account Compromise",
  "summary": "Investigation cheat sheet: triage, sign-ins, auth methods, devices, mailbox, app consent, user check.",
  "source": "Pavel Kalyasev, M365 Security Administrator (security team, Nov 2026)",
  "updated": "2026-11-19",
  "blocks": [
   {
    "type": "note",
    "text": "Goal: determine whether unauthorized access occurred, stop ongoing access, and identify affected data and users. If unauthorized access is confirmed or strongly suspected, start containment immediately (at least end all active sessions). Do not wait to finish the checklist."
   },
   {
    "type": "sub",
    "text": "Core rules"
   },
   {
    "type": "list",
    "items": [
     "Watch for suspicious locations.",
     "A successful MFA does not prove the activity was legitimate.",
     "Consider all factors, not just location or new MFA methods: suspicious-looking sign-ins may still be legitimate.",
     "If in doubt, contact the user directly or ask for a second opinion."
    ]
   },
   {
    "type": "p",
    "text": "Password changes alone are not enough. Terminate sessions, reset credentials, review audit data, registered devices and passkeys, collect evidence, and escalate deeper investigation instead of making destructive changes yourself."
   },
   {
    "type": "sub",
    "text": "1. Initial triage: record"
   },
   {
    "type": "list",
    "items": [
     "Tenant name and user principal name.",
     "Whether the account has administrative privileges.",
     "What triggered the investigation: user report, security alert, suspicious message or account change.",
     "First known suspicious activity and last known legitimate activity.",
     "Relevant timestamps, with time zone.",
     "Alerts, suspicious IP addresses, application names, devices, authentication methods.",
     "Whether the user is listed in the Geo-block policy exclusions."
    ]
   },
   {
    "type": "sub",
    "text": "2A. Sign-in activity"
   },
   {
    "type": "p",
    "text": "Where: Entra admin center → Monitoring & health → Sign-in logs → filter by the user (or Users → user → Sign-in logs). Review both interactive and non-interactive sign-ins, starting at the incident and going back to establish normal activity."
   },
   {
    "type": "list",
    "items": [
     "IP address and location: unfamiliar country, unusual provider, rapid location changes. Check IP reputation (e.g. ipinfo.io) to see why it differs from the usual one (e.g. VPN).",
     "Successful and failed attempts: repeated failures then success, unfamiliar successful access, attempts continuing after containment.",
     "Applications and resources the user rarely uses.",
     "Authentication details: unrecognized method, unexpected approval, MFA satisfied by an existing token. Check security.microsoft.com → Alerts for anomalous token alerts.",
     "Conditional Access: which policies applied, whether access was blocked, unexpected exclusions.",
     "Device: unfamiliar device ID, browser, OS, join status, generic names such as DESKTOP-*.",
     "Timeline: a suspicious sign-in followed by credential changes, mailbox changes or downloads."
    ]
   },
   {
    "type": "p",
    "text": "Open individual events; the summary row is not enough. Keep event identifiers for correlation."
   },
   {
    "type": "sub",
    "text": "Interpretation cautions"
   },
   {
    "type": "list",
    "items": [
     "IP geolocation can be wrong; VPNs and mobile networks explain location changes.",
     "A familiar country does not prove legitimacy.",
     "Missing device information does not prove compromise.",
     "Failed attempts alone do not prove successful access.",
     "Stolen tokens can give access after MFA was satisfied.",
     "Non-interactive sign-ins are useful when interactive ones look clean."
    ]
   },
   {
    "type": "note",
    "text": "A user targeted from many countries, bad-reputation IPs and tools like PowerShell, Azure CLI or Outlook Web must never be excluded from the MFA and Geo-block policies."
   },
   {
    "type": "sub",
    "text": "Unified audit log with PowerShell"
   },
   {
    "type": "p",
    "text": "Useful for repeatable or large searches. Use it alongside Entra sign-in and audit logs, not instead of them. Example: UserLoggedIn records for one user."
   },
   {
    "type": "indent",
    "text": "Connect-ExchangeOnline\n$SearchParameters = @{\n  StartDate      = \"2026-10-23 00:00:00Z\"\n  EndDate        = \"2026-11-23 00:00:00Z\"\n  UserIds        = \"user@contoso.com\"\n  Operations     = \"UserLoggedIn\"\n  RecordType     = \"AzureActiveDirectoryStsLogon\"\n  SessionId      = [guid]::NewGuid().ToString()\n  SessionCommand = \"ReturnLargeSet\"\n  ResultSize     = 5000\n}\nSearch-UnifiedAuditLog @SearchParameters"
   },
   {
    "type": "list",
    "items": [
     "Dates are UTC.",
     "One call returns a batch, not necessarily everything. ReturnLargeSet returns unsorted results, up to 50,000 records per session; split large searches into smaller date ranges.",
     "Expand the AuditData field (JSON, use ConvertFrom-Json) for device, status and browser details."
    ]
   },
   {
    "type": "sub",
    "text": "2B. Authentication methods and account changes"
   },
   {
    "type": "p",
    "text": "Where: Entra → Users → user → Authentication methods, together with Audit logs. Use audit records to see when a change happened and who made it."
   },
   {
    "type": "list",
    "items": [
     "New or unfamiliar passkeys/FIDO2 keys, Authenticator registrations, phone numbers or other methods.",
     "A Temporary Access Pass being created.",
     "Removal or replacement of legitimate methods.",
     "Unexpected password resets or security-info changes.",
     "Changes to account properties, group memberships or admin roles."
    ]
   },
   {
    "type": "note",
    "text": "Microsoft is running a FIDO2 passkey registration campaign, so users may legitimately register a passkey after MFA. If the passkey registration matches the suspicious sign-in, end sessions, reset the password and reset the MFA methods."
   },
   {
    "type": "sub",
    "text": "2C. Newly registered or joined devices"
   },
   {
    "type": "p",
    "text": "Where: Entra → Devices (the user’s devices) and Audit logs; check Intune separately for enrollment. An Entra device record does not mean the device is managed or compliant, and registering a device can be how an attacker keeps access."
   },
   {
    "type": "list",
    "items": [
     "Registration or join close to the suspicious sign-in.",
     "Devices the user does not recognize, unexpected ownership, OS or join type.",
     "Later sign-ins from the new device ID.",
     "Generic names (DESKTOP-*) registered at odd times: disable or delete them once they are no longer needed for the investigation."
    ]
   },
   {
    "type": "sub",
    "text": "2D. Mailbox activity"
   },
   {
    "type": "p",
    "text": "Where: Exchange admin center, Microsoft Purview audit search, and the mailbox where authorized."
   },
   {
    "type": "list",
    "items": [
     "Inbox rules: forwarding, redirecting, deleting, marking as read, moving to hide messages.",
     "Rule conditions targeting invoices, payments, security alerts or specific customers.",
     "Mailbox forwarding to unfamiliar outside addresses.",
     "Delegation: unexpected Full Access, Send As or Send on Behalf.",
     "Message trace: messages to unusual or many recipients."
    ]
   },
   {
    "type": "p",
    "text": "Check hidden inbox rules as well as visible ones. An empty Sent Items folder does not rule out malicious sending. Run after Connect-ExchangeOnline:"
   },
   {
    "type": "indent",
    "text": "$UserPrincipalName = \"user@contoso.com\"\nGet-InboxRule -Mailbox $UserPrincipalName -IncludeHidden | Format-List Name, Enabled, Description, Identity\nGet-Mailbox -Identity $UserPrincipalName | Format-List ForwardingAddress, ForwardingSmtpAddress, DeliverToMailboxAndForward, GrantSendOnBehalfTo\nGet-MailboxPermission -Identity $UserPrincipalName | Select-Object User, AccessRights, IsInherited, Deny\nGet-RecipientPermission -Identity $UserPrincipalName | Select-Object Trustee, AccessRights, IsInherited"
   },
   {
    "type": "sub",
    "text": "2E. Application access and consent"
   },
   {
    "type": "p",
    "text": "Where: Entra → Enterprise applications and App registrations, plus audit logs. Look for recently granted access involving mail read/send, files or SharePoint, persistent delegated access (offline_access), or broad directory/admin consent. Verify app ID and name, publisher, permissions, consent time and consenting identity."
   },
   {
    "type": "sub",
    "text": "3. Common patterns (hypotheses, not verdicts)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Pattern",
      "Typical sequence or clues"
     ],
     [
      "Password phishing",
      "User follows a link → enters credentials → unfamiliar access follows"
     ],
     [
      "MFA fatigue",
      "Repeated unexpected prompts → user approves one → unauthorized access"
     ],
     [
      "Session/token theft",
      "User completes MFA → suspicious access reuses the authenticated session"
     ],
     [
      "Authentication persistence",
      "Suspicious access → attacker adds an auth method or registers a device"
     ],
     [
      "Business email compromise",
      "Mailbox access → rules hide replies → payment details or conversations manipulated"
     ],
     [
      "Malicious application consent",
      "User authorizes an app → app reads mail or files"
     ],
     [
      "Device-code phishing",
      "User enters a sign-in code on a real Microsoft page, authorizing the attacker’s session"
     ]
    ]
   },
   {
    "type": "sub",
    "text": "4. Check with the user"
   },
   {
    "type": "p",
    "text": "Contact the user through a verified alternative channel, such as a known cell phone number. Ask:"
   },
   {
    "type": "list",
    "items": [
     "Were you travelling or using a VPN?",
     "Did you enter your password after following a link?",
     "Did you approve an unexpected MFA prompt or enter a device sign-in code?",
     "Did you recently register a device, passkey, security key or Authenticator app?",
     "Did you authorize a new application to access your account?"
    ]
   }
  ]
 },
 {
  "id": "atera-workstation-patching",
  "section": "patching",
  "icon": "🩹",
  "title": "Workstation Patching in Atera",
  "summary": "How Windows patch profiles work since November 2026, and what is excluded.",
  "source": "Yurii Horienkov (rebuild approved by Kanstantsin Famin and Dan LeClerc)",
  "updated": "2026-11-16",
  "blocks": [
   {
    "type": "sub",
    "text": "Why it was rebuilt"
   },
   {
    "type": "list",
    "items": [
     "The old profile ran Tuesday and Thursday at 1:00 AM on online PCs only; in one run only 19% of tasks succeeded.",
     "About 80% of workstations (43 of 54) were off at 1:00 AM and were skipped.",
     "423 online devices were waiting for a reboot, so their updates were not really installed.",
     "Most failed patches were old HP and Brother printer drivers, not Windows security updates.",
     "The Windows 11 upgrade failed on hardware that does not support Windows 11."
    ]
   },
   {
    "type": "sub",
    "text": "Current profiles (they work as a pair)"
   },
   {
    "type": "table",
    "rows": [
     [
      "Profile",
      "Schedule",
      "What it does"
     ],
     [
      "OS Patching",
      "Daily 1:00 AM",
      "Installs all Windows updates except hardware drivers. A PC that is off at night installs them when it comes back online. Never reboots during the day."
     ],
     [
      "WU Fallback",
      "Daily 2:30 AM",
      "Script that repairs Windows Update, installs what Atera could not, and reboots only between 12:00 and 5:00 AM."
     ]
    ]
   },
   {
    "type": "sub",
    "text": "Rules"
   },
   {
    "type": "list",
    "items": [
     "Windows 11 upgrade: only Windows 10 Home/Pro PCs that pass the hardware check, and only at night.",
     "Enterprise, LTSC and kiosk PCs get all Windows patches but are never upgraded to a new Windows version (licensing).",
     "Servers and domain controllers are not touched by the script; they have their own server update profiles.",
     "Printer and other hardware drivers are excluded from automatic patching.",
     "The old profile is kept for a fast rollback."
    ]
   },
   {
    "type": "sub",
    "text": "Maintenance night"
   },
   {
    "type": "p",
    "text": "Biggest gap: many club PCs are off at night. Clubs are asked to leave workstations on and logged off for maintenance, at minimum the Thursday night after Microsoft’s Patch Tuesday. See \"Computers Powered On 24/7\"."
   }
  ]
 },
 {
  "id": "computers-powered-on",
  "section": "patching",
  "icon": "🔌",
  "title": "Computers Powered On 24/7 (Client Requirement)",
  "summary": "Club Support requires club computers to stay on and connected overnight, weekends and holidays.",
  "source": "Kanstantsin Famin, COO",
  "updated": "2026-11-16",
  "blocks": [
   {
    "type": "p",
    "text": "Club Support requires all clubs to keep computers powered on and connected to the network 24/7, including overnight, weekends and holidays, so patching, security scans, endpoint monitoring and maintenance can run outside business hours."
   },
   {
    "type": "sub",
    "text": "What clubs are asked to do"
   },
   {
    "type": "list",
    "items": [
     "Do not shut down computers at the end of the day; lock them or sign out of Windows.",
     "Keep computers on and connected overnight and on weekends.",
     "Laptops: leave them on power and the network whenever practical.",
     "Monitors may be turned off."
    ]
   },
   {
    "type": "p",
    "text": "The COO sends this requirement to club controllers. The client email is in Client Templates → \"Keep Computers Powered On 24/7\"."
   },
   {
    "type": "sub",
    "text": "Club-specific arrangements"
   },
   {
    "type": "table",
    "rows": [
     [
      "Club",
      "Arrangement",
      "Date"
     ],
     [
      "The Glencoe Club (GLC)",
      "Desktops stay on and locked when not in use. Laptops stay on every Thursday overnight for scheduled maintenance and security updates. The CFO (Garrett Cook) communicates this to staff.",
      "2026-12-01"
     ]
    ]
   }
  ]
 },
 {
  "id": "tpl-computers-on",
  "section": "templates",
  "icon": "✉️",
  "title": "Keep Computers Powered On 24/7",
  "summary": "Email to club controllers explaining the 24/7 requirement.",
  "source": "Kanstantsin Famin, COO",
  "updated": "2026-11-16",
  "blocks": [
   {
    "type": "note",
    "text": "Sent by the COO to controllers. Use it as the wording when a club asks why computers must stay on."
   },
   {
    "type": "indent",
    "text": "Good day, [Client Name],\n\nAs cybersecurity threats continue to evolve and cyberattacks become increasingly sophisticated, Club Support Inc. is taking additional proactive measures to strengthen the security and protection of our clients’ IT environments.\n\nEffective immediately, Club Support Inc. requires all clubs to keep their computers powered on and connected to the network 24 hours a day, 7 days a week, including overnight, weekends, and holidays.\n\nWhy is this important?\nClub Support performs critical security and maintenance activities outside regular business hours, including:\n• Security updates and patching\n• Endpoint security monitoring\n• Scheduled vulnerability assessments and security scans\n• Preventive maintenance and health checks\n• Support for the club’s cybersecurity policies and cyber insurance requirements, where applicable\n\nWhat do we ask from your team?\n• Do not shut down computers at the end of the workday.\n• Employees may lock their computers or sign out of Windows when leaving for the day.\n• Computers should remain powered on and connected to the network overnight and during weekends.\n• Laptop users should leave their devices connected to power and the network whenever practical.\n• Computer monitors may be turned off to conserve energy.\n\nCybercriminals do not operate on a 9-to-5 schedule, and neither does cybersecurity. When computers are turned off, critical security updates, vulnerability scans, and maintenance may be delayed, leaving systems exposed to known vulnerabilities.\n\nWe kindly ask all Club Controllers to share this requirement with their department managers and employees.\n\nClub Support Inc."
   }
  ]
 },
 {
  "id": "tpl-apple-updates",
  "section": "templates",
  "icon": "🍎",
  "title": "Apple Devices Security Update",
  "summary": "Notice asking club staff to update iPhones, iPads and Macs, including personal devices.",
  "source": "Kanstantsin Famin, COO",
  "updated": "2026-11-13",
  "blocks": [
   {
    "type": "note",
    "text": "Replace [Client Name]. Send when Apple releases important security updates."
   },
   {
    "type": "indent",
    "text": "Hi [Client Name],\n\nApple has released important security updates to address vulnerabilities affecting iPhones, iPads, and Mac computers, including MacBooks. These vulnerabilities could potentially allow unauthorized access to sensitive information or compromise device security.\n\nThese vulnerabilities affect both business-owned and personal Apple devices. Whether a device is used for work, personal activities, or both, it is important to update it to the latest supported software version.\n\nClub Support Inc. strongly recommends that all club employees update their Apple devices as soon as possible, including personally owned devices.\n\nHow to update:\n• iPhone / iPad: Settings → General → Software Update\n• Mac / MacBook: Apple menu → System Settings → General → Software Update\n\nBefore installing updates, please save your work and connect the device to power. A restart may be required.\n\nWhy is this important? A compromised personal device can expose passwords, email accounts and other data, putting both personal and business information at risk.\n\nPlease share this notice with all club employees. If you need help with club-owned devices, contact Club Support.\n\nClub Support Inc.\nIT Support & Cybersecurity Team"
   }
  ]
 }
];
