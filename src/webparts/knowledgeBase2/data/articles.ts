/* eslint-disable max-lines */
// Knowledge Base articles: policies, security, patching & maintenance, server guides, tools, process playbooks, client templates.
// Sourced from team emails (see each article's source and updated date). Rendered with the client DocBlock renderer.
import type { DocBlock } from './types';

export type ArticleSection = 'policies' | 'security' | 'patching' | 'templates' | 'servers' | 'tools' | 'playbooks';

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
    "text": "Some clubs have designated individuals who are the only people allowed to submit these requests, whatever another employee’s position. Check the client’s Support Policies in this KB and the account authorization reference spreadsheet in TechTeamDocs before acting, and add new instructions to both when a club gives them."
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
  "title": "Geo-Exclusion Requests (Travel Outside Canada/USA)",
  "summary": "Temporary geo-block exclusions through Entra PIM: what to collect, step by step, verify, record in CSMS.",
  "source": "Dan LeClerc, Support Manager (process 2026-03-25, updates 2026-08-20 and 2026-10-06)",
  "updated": "2026-10-06",
  "blocks": [
   {
    "type": "note",
    "text": "Every client tenant has a Conditional Access policy \"Geo-Block Canada/USA\" that allows Microsoft 365 sign-ins only from Canada or the USA. A traveller is excluded temporarily by a PIM assignment to the group \"GeoPolicy-Exclusions\". Entra adds and removes the user automatically on the dates you set."
   },
   {
    "type": "sub",
    "text": "Why it matters"
   },
   {
    "type": "p",
    "text": "A client mailbox left unprotected after travel led to an account breach. Missed or late exclusions have also left club GMs abroad without access. Pre-schedule exclusions as soon as a request comes in, and never leave an exclusion open after the return date."
   },
   {
    "type": "sub",
    "text": "What you need first"
   },
   {
    "type": "list",
    "items": [
     "The traveller’s full UPN (e.g. john.smith@clientdomain.com).",
     "Exact departure date (start).",
     "Exact return date, when access is no longer needed (end).",
     "Approval from an authorized person. Some clubs allow only named approvers: check the client’s Support Policies (e.g. Boulevard Club)."
    ]
   },
   {
    "type": "p",
    "text": "If you are still waiting for details (for example the return date), create the assignment for one week anyway, then extend or shorten it once the client replies."
   },
   {
    "type": "sub",
    "text": "Add the exclusion"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Sign in to the client tenant at entra.microsoft.com."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Go to Identity → Groups → All groups, search for \"GeoPolicy-Exclusions\" and open it."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Select Privileged Identity Management, then Active assignments."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Click + Add assignments. Role: Member. Member: the travelling user. Click Next."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Assignment type: Active (not Eligible). Start: departure date. End: return date (or the following day if they need access on the return date)."
   },
   {
    "type": "step",
    "num": 6,
    "text": "Justification, e.g. \"Client travelling to [Country] – approved by [Client Contact]. Completed by [Technician Name].\" Click Assign."
   },
   {
    "type": "step",
    "num": 7,
    "text": "Confirm the user appears under Active assignments with the correct dates."
   },
   {
    "type": "step",
    "num": 8,
    "text": "Record the exclusion in the GeoPolicy section of CSMS. This replaces the old Geo tracking spreadsheet; the request is not closed until it is logged."
   },
   {
    "type": "sub",
    "text": "Verify it works"
   },
   {
    "type": "list",
    "items": [
     "GeoPolicy-Exclusions → Members: the user appears on or after the start date.",
     "Protection → Conditional Access → Policies → \"Geo-Block Canada\" → Users → Exclude: GeoPolicy-Exclusions is listed.",
     "Before closing the ticket, double-check the user actually has access."
    ]
   },
   {
    "type": "sub",
    "text": "If something goes wrong"
   },
   {
    "type": "table",
    "rows": [
     [
      "Problem",
      "Action"
     ],
     [
      "GeoPolicy-Exclusions group not found",
      "The tenant has not been set up yet. See \"GeoPolicy-Exclusions Group Setup\" or escalate to your team lead."
     ],
     [
      "PIM option not visible",
      "PIM may not be enabled. Escalate to your team lead."
     ],
     [
      "User not added on the start date",
      "Check the assignment type is Active, not Eligible. If wrong, recreate it."
     ],
     [
      "Geo-Block policy not present",
      "Look for any policy with geo restrictions. If unsure, escalate."
     ],
     [
      "Error creating the assignment",
      "Take a screenshot and escalate."
     ],
     [
      "Client still cannot get email abroad",
      "Confirm the assignment is Active with correct dates and the group is still excluded in Conditional Access. Escalate if the cause is unclear."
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
     "Always confirm travel dates with the client before creating the exclusion.",
     "Never add users to GeoPolicy-Exclusions directly, outside PIM.",
     "Update the assignment if travel dates change; delete it early if the client returns sooner.",
     "Review the active exclusions for your clients; legacy (non-PIM) exclusions must be migrated to PIM."
    ]
   }
  ]
 },
 {
  "id": "license-requests",
  "section": "policies",
  "icon": "📜",
  "title": "License Requests",
  "summary": "All license changes go through licenses@clubsupportinc.com so billing in Stellr stays correct.",
  "source": "Daria Kochetkova, Administrative Assistant / Bookkeeper (reminders Apr, Jun, Oct 2026)",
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
    "type": "p",
    "text": "If you see unused licenses available in the Microsoft admin portal, confirm by email whether they can be used before assigning them."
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
    "text": "The COO sends this requirement to club controllers."
   },
   {
    "type": "p",
    "text": "Club-specific arrangements are in each client’s Support Policies (e.g. The Glencoe Club → Computers Powered On)."
   }
  ]
 },
 {
  "id": "client-communication",
  "section": "policies",
  "icon": "💬",
  "title": "Technician–Client Communication Guideline",
  "summary": "Eight rules for every client interaction, from greeting to closing the ticket.",
  "source": "Dan LeClerc, Support Manager (CSI Tech Communications Guide)",
  "updated": "2026-04-09",
  "blocks": [
   {
    "type": "note",
    "text": "Every client interaction must be professional, clear and confidence-building. Good communication is just as important as fixing the issue. Keep this guideline at hand during the day."
   },
   {
    "type": "table",
    "rows": [
     [
      "Rule",
      "What it means"
     ],
     [
      "1. Be professional",
      "Greet the client politely and introduce yourself and the company. Speak clearly and respectfully, stay calm even if the client is frustrated. No slang, sarcasm or blaming others."
     ],
     [
      "2. Set expectations",
      "Tell the client what the issue appears to be, what you are doing next, whether you need to escalate, and when they can expect the next update."
     ],
     [
      "3. Respond promptly",
      "Acknowledge tickets, emails and calls quickly. If there is no fix yet, still give a status update. Never go silent: \"still working on it\" is better than no update."
     ],
     [
      "4. Keep it simple",
      "Explain in plain language, avoid jargon, say what you are doing and confirm they understand the next step. If the client looks confused, simplify."
     ],
     [
      "5. Handle frustrated clients",
      "Listen first, do not argue, acknowledge the impact, move to a solution quickly, escalate internally if needed."
     ],
     [
      "6. Document everything",
      "Ticket notes include what the client reported, what you tested, found and changed, what you told the client, and any promises or next steps. If it was done or said, document it."
     ],
     [
      "7. Own the ticket",
      "You own the issue until it is resolved. Do not assume someone else will update the client. When escalating, include full notes and findings. No blind escalations, no dropped communication."
     ],
     [
      "8. Close properly",
      "Confirm with the client before closing, confirm the issue is resolved, summarize what was done, thank them and invite them to reach out again."
     ]
    ]
   },
   {
    "type": "sub",
    "text": "Example phrases"
   },
   {
    "type": "indent",
    "text": "\"Good morning, this is [Name] from Club Support. I’m calling regarding your ticket and would like to help.\"\n\"I’ve identified the issue and need to escalate it to our server team. I will update you by 2:00 PM.\"\n\"I understand the urgency. We are treating this as a priority and I will keep you updated.\"\n\"The issue has been resolved by updating the workstation and restarting the application. Please let us know if anything further comes up.\""
   },
   {
    "type": "sub",
    "text": "Golden rules"
   },
   {
    "type": "table",
    "rows": [
     [
      "Do",
      "Don’t"
     ],
     [
      "Be polite",
      "Blame others"
     ],
     [
      "Be clear",
      "Use confusing jargon"
     ],
     [
      "Be responsive",
      "Disappear without updates"
     ],
     [
      "Be accountable",
      "Escalate without notes"
     ],
     [
      "Document everything",
      "Close tickets too early"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Fix the issue. Build confidence. Keep the client informed."
   }
  ]
 },
 {
  "id": "team-coordination",
  "section": "policies",
  "icon": "🤝",
  "title": "Team Coordination: Escalations, Lunch & On-Call",
  "summary": "Who to escalate to, lunch coverage, the On-Lunch status, on-call reporting and weekly metrics.",
  "source": "Dan LeClerc, Support Manager (Mar–May 2026)",
  "updated": "2026-05-06",
  "blocks": [
   {
    "type": "sub",
    "text": "Troubleshooting and escalation"
   },
   {
    "type": "list",
    "items": [
     "Research and try a solution first, then ask a colleague; share what you have already tried.",
     "Ask for help in the Call Teams chat so everyone sees it and can contribute.",
     "Escalations go to the Support Manager (Dan), who involves others when needed. When he is away, Artem and Paul oversee the support department.",
     "Contact managers after hours only for urgent situations; they are reachable by cell phone if something is critical."
    ]
   },
   {
    "type": "sub",
    "text": "Lunch coverage"
   },
   {
    "type": "list",
    "items": [
     "No more than 2 technicians on lunch at the same time.",
     "Coordinate lunch in the Teams chat.",
     "Set the \"On-Lunch\" status in CSMS when you leave and switch it back when you return.",
     "Exception: team members who use lunch to pick up children from school."
    ]
   },
   {
    "type": "sub",
    "text": "On-call reporting"
   },
   {
    "type": "p",
    "text": "Enter on-call updates in CSMS as incidents happen, or as soon as possible after they are resolved, not all at once at the end of the rotation. The earned day off after an on-call rotation is linked to consistent on-call reporting."
   },
   {
    "type": "sub",
    "text": "Weekly metrics"
   },
   {
    "type": "p",
    "text": "Each Monday/Tuesday technicians get weekly statistics: tickets assigned and closed, and time on the phone. Baseline: 20 tickets and 5 hours of phone support per week; on-site visits are taken into account. Technicians below the baseline get a supportive check-in with management."
   },
   {
    "type": "sub",
    "text": "Where to find company information"
   },
   {
    "type": "p",
    "text": "The internal Club Support Hub (SharePoint) holds company policies, HR documents and forms (under Onboarding & Resources), team and department information, and client and service information. Technical documents for the support team are in TechTeamDocuments."
   }
  ]
 },
 {
  "id": "secret-sharing",
  "section": "security",
  "icon": "🔑",
  "title": "Passwords & Secrets: CSMS Secret Sharing Only",
  "summary": "Zero tolerance: no passwords or secrets in emails, tickets or Teams. Send an expiring Secret Sharing link.",
  "source": "Justin Rideout (policy and Secret Sharing User Guide); Kanstantsin Famin asked for it in the KB",
  "updated": "2026-07-08",
  "blocks": [
   {
    "type": "note",
    "text": "All passwords and sensitive information shared with clients or colleagues must go through Secret Sharing in CSMS (Support → Secret Sharing). There is zero tolerance for passwords or secrets in emails, ticket comments, Teams messages and similar: they stay in inboxes and message history forever."
   },
   {
    "type": "sub",
    "text": "This covers"
   },
   {
    "type": "list",
    "items": [
     "Temporary account passwords handed to clients.",
     "Wi-Fi credentials, PIN codes and access keys.",
     "Any other value you would not want sitting in an inbox indefinitely."
    ]
   },
   {
    "type": "sub",
    "text": "Step 1 — Generate or paste the secret"
   },
   {
    "type": "p",
    "text": "The top card has three tabs. You can also skip them and paste your own value into the Secret field."
   },
   {
    "type": "table",
    "rows": [
     [
      "Tab",
      "Use it for",
      "Options"
     ],
     [
      "Simple (Passphrase)",
      "Passwords the user types by hand, e.g. logging in at the front desk",
      "3–7 words, separator, add a number, capitalize"
     ],
     [
      "Complex (Password)",
      "Values that will be pasted: Wi-Fi keys, system account credentials",
      "8–32 characters, upper case, numbers, symbols; strength bar"
     ],
     [
      "Strength Checker",
      "Checking an existing password",
      "Length, entropy, estimated crack time and tips"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Click \"Use this passphrase/password ↓\" to push the value into the form."
   },
   {
    "type": "sub",
    "text": "Step 2 — Create the secure link"
   },
   {
    "type": "list",
    "items": [
     "Label (required): what it is, e.g. \"John’s new Windows password\". The recipient sees it on the reveal page.",
     "Secret: the value itself (eye icon to check it).",
     "Expiry: 1 hour, 4 hours, 24 hours, 3 days or 7 days.",
     "Views: one-time only, up to 3, up to 10, or unlimited until expiry."
    ]
   },
   {
    "type": "p",
    "text": "Both limits apply independently: whichever comes first ends the link."
   },
   {
    "type": "note",
    "text": "Recommended for passwords: one-time only + 24 hours (the default). The client gets a full business day and the link self-destructs on first view."
   },
   {
    "type": "sub",
    "text": "Step 3 — Share the link"
   },
   {
    "type": "p",
    "text": "Click Generate Secure Link, then Copy, and send the link by email, Teams or whatever channel you are using. The link is a random code with no information about the secret."
   },
   {
    "type": "note",
    "text": "Never send the secret and the label in the same message. Just send the link with a short note like \"Your new password is in this secure link.\""
   },
   {
    "type": "sub",
    "text": "What the recipient sees"
   },
   {
    "type": "p",
    "text": "A branded Club Support page with the label, the secret, a copy button, the expiry time (Toronto time zone) and a one-time notice. No login is needed. If the link was already viewed, expired or revoked, the page says so."
   },
   {
    "type": "sub",
    "text": "Managing your secrets"
   },
   {
    "type": "list",
    "items": [
     "Your Active Secrets (right side) lists everything you created, with status and view count.",
     "Copy link: resend an active link without making a new one.",
     "Revoke: kills a link within seconds, e.g. if it went to the wrong person.",
     "Restore: creates a new link for a burned secret, only within a limited vault window."
    ]
   },
   {
    "type": "sub",
    "text": "Tips"
   },
   {
    "type": "list",
    "items": [
     "Recipient says the link doesn’t work: if it shows Burned it was already viewed; if the expiry is red it may have expired. Create a new link.",
     "Same password for several people: set Views to the number of people instead of sending separate links.",
     "Sent to the wrong address: revoke immediately."
    ]
   }
  ]
 },
 {
  "id": "pam-access",
  "section": "security",
  "icon": "🛡️",
  "title": "PAM Access: Privileged Access to Client Servers",
  "summary": "All domain admin access goes through PAM in CSMS: your CSI-* account, ticket reference, time-limited sessions.",
  "source": "Justin Rideout (go-live 2026-07-08, PAM Access User Guide); CSMS update by Dakotah Makortoff",
  "updated": "2026-08-20",
  "blocks": [
   {
    "type": "note",
    "text": "PAM Access in CSMS is the only supported way to get domain admin access to client Active Directory environments. The shared CSupport accounts are being disabled; do not rely on them. Microsoft 365 admin access is not part of PAM yet. If a club is not in PAM yet, it still uses its standard/legacy credentials."
   },
   {
    "type": "sub",
    "text": "How it works"
   },
   {
    "type": "p",
    "text": "Each technician has one AD account per client domain, named CSI-Firstname. It stays disabled with a random password between sessions. When you request access, CSMS generates a one-time session password, enables your CSI-* account and adds it to Domain Admins. When the session ends (revoked or expired) you are removed from the group, the account is disabled and the password is rotated."
   },
   {
    "type": "list",
    "items": [
     "Before your first session: PAM must be enabled on your CSMS account, MFA set up, and your CSI-* account provisioned on the client domain. \"No provisioned account found\" → contact an admin.",
     "Session passwords are shown once and cannot be retrieved later.",
     "CSMS checks for expired sessions every 2 minutes. Every action is in the audit log: who, which client, how long, and the ticket reference."
    ]
   },
   {
    "type": "sub",
    "text": "Requesting access"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Select a client in the left panel. Green = online, requests are processed in seconds. Red = offline, requests queue until the client is reachable; contact an admin if it stays offline."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Select a target device. Credentials are domain-wide; the device only decides which machine the session connects to. Domain Controllers (DC badge) are the standard target."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Set duration (1, 2, 4 or 8 hours; choose the shortest that covers the work) and the ticket/reason, e.g. the Atera ticket number or \"GP config change\". Always enter a meaningful reference."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Click Request Domain Admin Access. The Access Granted panel shows the session password, your CSI-* account, the server, the domain and the expiry. Copy the password before leaving the panel."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Connect to the server (we use Splashtop through Atera; ignore mentions of RDP in PAM). Log in as Domain\\CSI-Name with the session password. If login fails right after granting, wait 10–15 seconds and retry."
   },
   {
    "type": "step",
    "num": 6,
    "text": "When done, click Revoke Session (grant panel or Active Sessions card). Within about 30 seconds you are removed from Domain Admins and disabled. Always revoke manually rather than letting the session expire."
   },
   {
    "type": "p",
    "text": "When normal clipboard pasting is restricted, use the remote-support app’s \"paste as keystrokes\" feature, and make sure the password goes into the intended field."
   },
   {
    "type": "sub",
    "text": "Active sessions and expiry"
   },
   {
    "type": "p",
    "text": "The Active Sessions card refreshes every 15 seconds and shows client, account and server, run time, ticket reference and a countdown (red in the last 10 minutes). You get a Teams message 5 minutes before expiry; use Extend to add time, or you will be logged off."
   },
   {
    "type": "table",
    "rows": [
     [
      "Status",
      "Meaning"
     ],
     [
      "Pending",
      "Request received, not yet picked up"
     ],
     [
      "Granting",
      "Account being enabled and added to Domain Admins"
     ],
     [
      "Active",
      "Access is live"
     ],
     [
      "Revoking",
      "Group membership being removed, account being disabled"
     ],
     [
      "Revoked",
      "Session ended: account disabled, password rotated"
     ],
     [
      "Failed",
      "Something went wrong: contact an admin"
     ]
    ]
   },
   {
    "type": "sub",
    "text": "Field Technician Access"
   },
   {
    "type": "p",
    "text": "For on-site visits a yellow \"Field Technician Access\" button appears when your CSMS status is On-Site (top bar) and a client is selected."
   },
   {
    "type": "table",
    "rows": [
     [
      "",
      "Domain Admin Access",
      "Field Tech Access"
     ],
     [
      "Password",
      "Random, shown once in CSMS",
      "Fixed shared secret managed by an admin, never shown"
     ],
     [
      "Duration",
      "Up to 8 hours",
      "Always 30 minutes, auto-revoked"
     ],
     [
      "Status required",
      "Any",
      "On-Site only"
     ],
     [
      "Use case",
      "Remote work, server/AD configuration",
      "Quick on-site login at the club"
     ]
    ]
   },
   {
    "type": "sub",
    "text": "Troubleshooting"
   },
   {
    "type": "table",
    "rows": [
     [
      "Problem",
      "What to do"
     ],
     [
      "Login fails right after granting",
      "Wait 10–15 s and retry. Still failing after 30 s with status Active → contact an admin."
     ],
     [
      "Client shows offline",
      "Requests queue but will not activate. Contact an admin."
     ],
     [
      "\"No provisioned account found\"",
      "Your CSI-* account is not on that domain yet. Contact an admin."
     ],
     [
      "Session stuck on Granting",
      "Revoke and request again. If it keeps happening for one client, contact an admin."
     ],
     [
      "Forgot to copy the password",
      "It cannot be retrieved. Revoke, wait about 30 s, request again."
     ],
     [
      "Session expired while working",
      "Request a new session and reconnect. For long work choose a longer duration up front."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Report PAM bugs to Justin or Dakotah."
   }
  ]
 },
 {
  "id": "jonas-verification",
  "section": "security",
  "icon": "☎️",
  "title": "Verify All Jonas Support Requests",
  "summary": "Unexpected requests from \"Jonas support\" for remote access are suspicious until verified.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-07-17",
  "blocks": [
   {
    "type": "note",
    "text": "Attackers impersonate Jonas support to get remote access to club systems. Jonas support will not call unexpectedly asking for access. Treat any unexpected Jonas access request as suspicious until you have verified it."
   },
   {
    "type": "sub",
    "text": "Before granting any access"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Confirm the caller is using a recognized Jonas phone number or an @jonasclub.com email address."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Get the technician’s full name and the Jonas case number."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Verify the request directly with Jonas, using a contact you already know, not one the caller gives you."
   },
   {
    "type": "step",
    "num": 4,
    "text": "If anything does not match, do not grant access and escalate to a manager."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Document it in a ticket: caller name, phone number, case number, club, and what access was requested."
   }
  ]
 },
 {
  "id": "hyperv-live-migration",
  "section": "servers",
  "icon": "🔁",
  "title": "Hyper-V Live Migration Checklist",
  "summary": "Pre-migration, network, storage, migration and post-migration checks for every VM move.",
  "source": "Kanstantsin Famin, COO",
  "updated": "2026-05-13",
  "blocks": [
   {
    "type": "p",
    "text": "Use this checklist for all future VM migrations."
   },
   {
    "type": "sub",
    "text": "Pre-migration planning"
   },
   {
    "type": "list",
    "items": [
     "Source and destination run compatible versions of Windows Server and Hyper-V.",
     "Both hosts are joined to the same Active Directory domain.",
     "CPU compatibility between the hosts is confirmed.",
     "The destination has enough RAM, CPU and storage.",
     "Current VM configuration and network settings are documented.",
     "Both hosts have the latest Windows updates.",
     "Antivirus exclusions for Hyper-V are configured."
    ]
   },
   {
    "type": "sub",
    "text": "Network configuration"
   },
   {
    "type": "list",
    "items": [
     "Network connectivity between the hosts is verified.",
     "DNS resolution works between the servers; test ping and name resolution.",
     "Virtual switches exist on both hosts and are configured identically.",
     "Firewall rules allow Hyper-V Live Migration.",
     "CredSSP or Kerberos authentication is enabled as required."
    ]
   },
   {
    "type": "sub",
    "text": "Storage validation"
   },
   {
    "type": "list",
    "items": [
     "The destination storage location exists.",
     "There is enough free disk space.",
     "Permissions on the VM storage folders are correct.",
     "Storage health and performance are checked.",
     "Snapshots/checkpoints are reviewed before migration."
    ]
   },
   {
    "type": "sub",
    "text": "Migration"
   },
   {
    "type": "list",
    "items": [
     "Monitor CPU, memory and network use during the migration.",
     "Check VM status afterwards.",
     "Confirm VM network connectivity.",
     "Validate that applications and services work.",
     "Check event logs for warnings or errors.",
     "Confirm users can reach services normally."
    ]
   },
   {
    "type": "sub",
    "text": "Post-migration"
   },
   {
    "type": "list",
    "items": [
     "Remove old VM files from the source host, only after validation.",
     "Update documentation with the new VM location.",
     "Verify backup jobs on the destination host.",
     "Update monitoring systems."
    ]
   }
  ]
 },
 {
  "id": "csms-app",
  "section": "tools",
  "icon": "🧩",
  "title": "CSMS Web App",
  "summary": "New address, status pages, feedback page, and where things live in CSMS.",
  "source": "Dakotah Makortoff, IT Technician",
  "updated": "2026-08-20",
  "blocks": [
   {
    "type": "p",
    "text": "CSMS moved to a new, locally hosted provider: https://csms.clubsupport.app/. The old address redirects, but update your bookmarks and links."
   },
   {
    "type": "list",
    "items": [
     "Status page: available inside the app, and publicly at https://statusclubsupport.app/ for CSMS status and known service issues.",
     "Feedback page: submit ideas and suggestions to improve CSMS.",
     "PAM: privileged server access (see \"PAM Access\").",
     "Support → Secret Sharing: send passwords and secrets (see \"Passwords & Secrets\").",
     "Service → Procurement Request: purchasing requests (see \"Purchasing Requests\").",
     "GeoPolicy section: record every geo-exclusion.",
     "Client documentation: site notes such as entrances, parking and check-in for on-site visits.",
     "On-Lunch status and on-call reporting."
    ]
   },
   {
    "type": "p",
    "text": "Most areas were redesigned. Take time to explore the app and send feedback."
   }
  ]
 },
 {
  "id": "ventoy-usb",
  "section": "tools",
  "icon": "💾",
  "title": "Ventoy USB & On-Site Toolkit",
  "summary": "Required technician kit, and how to build the standard Ventoy USB with Windows 11 and Parted Magic.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-03-12",
  "blocks": [
   {
    "type": "sub",
    "text": "Required equipment for on-site visits"
   },
   {
    "type": "list",
    "items": [
     "Basic hand tools and a measuring tape.",
     "Cable tester / tone generator.",
     "Crimper with side cutter.",
     "Cable straps / zip ties.",
     "NVMe caddy and SATA-to-USB adapter.",
     "An assortment of large and small prefab Ethernet cables in your vehicle (large CAT6 rolls are shared).",
     "Ventoy USB drive, at least 32 GB.",
     "External hard drive, at least 2 TB, for data migrations, temporary backups and cloning."
    ]
   },
   {
    "type": "p",
    "text": "Confirm with your Regional Manager what you already have. You may buy the Ventoy USB, the external drive and prefab cables yourself and expense them at month-end; if that is hard, ask your manager and purchasing will buy them."
   },
   {
    "type": "sub",
    "text": "Build the Ventoy USB"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Download Ventoy from https://www.ventoy.net/en/download.html and install it on the USB (instructions: https://www.ventoy.net/en/doc_start.html)."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Enable Secure Boot support when creating the USB. Do not disable Secure Boot on a client PC to boot Ventoy: that can trigger BitLocker recovery."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Copy ISO files into the main (empty) partition; each ISO becomes a boot option."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Add the latest Windows 11 ISO (Media Creation Tool or https://www.microsoft.com/en-us/software-download/)."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Add the Parted Magic ISO (link in Dan’s email of 2026-03-12; more at https://partedmagic.com/). Other images such as Hiren’s are optional."
   },
   {
    "type": "step",
    "num": 6,
    "text": "Test-boot the USB on at least one system."
   },
   {
    "type": "note",
    "text": "The first time Ventoy boots on a new machine, you are asked to enroll the Ventoy key in the UEFI MOK manager. It takes a few seconds and is required on Secure Boot systems. Steps: https://www.ventoy.net/en/doc_secure.html"
   }
  ]
 },
 {
  "id": "atera-issue-report",
  "section": "tools",
  "icon": "🐞",
  "title": "Reporting an Atera Problem (HAR File)",
  "summary": "What to capture when Atera misbehaves, so Atera support can investigate.",
  "source": "Kanstantsin Famin, COO",
  "updated": "2026-08-18",
  "blocks": [
   {
    "type": "p",
    "text": "As soon as an issue happens in Atera:"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Take a screenshot of the issue, including the time."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Open Atera in Chrome or Firefox and press F12 to open Dev Tools."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Select the Network tab."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Reproduce the issue and wait for the page to finish loading. Stop recording."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Right-click a record → Save as HAR with content."
   },
   {
    "type": "step",
    "num": 6,
    "text": "Optionally save the Console tab logs too (right-click → Save as)."
   },
   {
    "type": "step",
    "num": 7,
    "text": "Send the files to Atera support."
   },
   {
    "type": "note",
    "text": "Ask Atera for Tier 2 support right away, not Tier 1."
   }
  ]
 },
 {
  "id": "onsite-dispatch",
  "section": "playbooks",
  "icon": "🚗",
  "title": "On-Site Visits: Requests, Dispatch & After-Hours",
  "summary": "How to request a site visit, after-hours email rule, dispatch tickets, notes, and first-visit prep.",
  "source": "Cameron Gray, Service Manager; Justin Rideout; Dan LeClerc; Artem Musalov",
  "updated": "2026-06-29",
  "blocks": [
   {
    "type": "sub",
    "text": "Requesting a site visit"
   },
   {
    "type": "list",
    "items": [
     "During business hours: Teams messages and calls to the Service Manager are fine.",
     "After business hours (Ontario time): every site visit request must be emailed to the Service Manager, even if you already mentioned it in Teams. This is non-negotiable.",
     "If there is an Atera ticket, put the ticket number in the email so it can be moved to the Service Dept. ticketing system. An internal note in Atera alone is not enough.",
     "If you assign an Atera ticket to the Service Manager, tell him and confirm he knows."
    ]
   },
   {
    "type": "sub",
    "text": "What the email must include"
   },
   {
    "type": "list",
    "items": [
     "Client name.",
     "Contact person and details.",
     "What the issue is.",
     "Why an on-site is required.",
     "Any urgency or timing the client mentioned."
    ]
   },
   {
    "type": "sub",
    "text": "Dispatch and documentation"
   },
   {
    "type": "step",
    "num": 1,
    "text": "On-site tickets are created and dispatched ahead of time in CSMS, usually by your Regional Manager."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Mark the ticket En-Route when you start travelling to the club."
   },
   {
    "type": "step",
    "num": 3,
    "text": "After the visit, add clear, detailed notes of the work done, with photos where applicable."
   },
   {
    "type": "sub",
    "text": "Before visiting a club for the first time"
   },
   {
    "type": "p",
    "text": "Check the club’s documentation in CSMS: which entrance to use, parking, check-in, who to ask for. If something is not documented, add it for the next person."
   },
   {
    "type": "sub",
    "text": "Field technicians"
   },
   {
    "type": "p",
    "text": "Requests for information from field technicians, and client requests to speak to one, go through the Service Manager. Do not call field techs directly or transfer calls to their cells: they are working on site and may not have the latest support history, licensing, access or troubleshooting context."
   }
  ]
 },
 {
  "id": "purchasing-requests",
  "section": "playbooks",
  "icon": "🛒",
  "title": "Purchasing Requests",
  "summary": "All client purchases go through the CSMS Procurement Request page or purchasing@clubsupportinc.com.",
  "source": "Kanstantsin Famin, COO; Justin Rideout",
  "updated": "2026-08-06",
  "blocks": [
   {
    "type": "p",
    "text": "Applies to the Support and Service teams. Requests in Teams are not accepted. Verbal or phone requests must be turned into a ticket and submitted."
   },
   {
    "type": "sub",
    "text": "How to submit"
   },
   {
    "type": "list",
    "items": [
     "Preferred: CSMS → Service → Procurement Request. It fills in the client and contact details for the purchasing team.",
     "Or email purchasing@clubsupportinc.com (forwarding the client’s email is fine)."
    ]
   },
   {
    "type": "sub",
    "text": "Include"
   },
   {
    "type": "list",
    "items": [
     "Client name and site/location.",
     "Requestor name.",
     "Item(s) and quantity.",
     "Business justification or purpose.",
     "Required-by date and delivery instructions, if any."
    ]
   }
  ]
 },
 {
  "id": "user-offboarding",
  "section": "playbooks",
  "icon": "🚪",
  "title": "User Offboarding",
  "summary": "Use the Employee IT Offboarding Form for every offboarding, and save it as a record.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-03-19",
  "blocks": [
   {
    "type": "p",
    "text": "The Employee IT Offboarding Form lists the systems and access points to review and secure, and serves as a record of what was done."
   },
   {
    "type": "step",
    "num": 1,
    "text": "Confirm the request comes from an authorized person (see \"Account Request Authorization & Verification\")."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Copy the \"User Offboarding\" template from Tech Team Documents in SharePoint."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Name the copy \"Club – Full Name or Position Name\", e.g. \"DER – Billy Joel\"."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Work through the relevant sections. Not every section applies to every club or role."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Save the completed form in the same SharePoint folder."
   },
   {
    "type": "note",
    "text": "Club-specific steps are in the client’s Support Policies, e.g. Calgary Winter Club removes the user from all distribution and security groups."
   }
  ]
 },
 {
  "id": "ticket-monitoring",
  "section": "playbooks",
  "icon": "👀",
  "title": "Daily Ticket Monitoring",
  "summary": "Use the Unassigned, Assigned to Me and Everything filters; watch Everything in the first third of your shift.",
  "source": "Dan LeClerc, Support Manager",
  "updated": "2026-09-11",
  "blocks": [
   {
    "type": "sub",
    "text": "Use these three Atera filters regularly"
   },
   {
    "type": "table",
    "rows": [
     [
      "Filter",
      "Why"
     ],
     [
      "Unassigned",
      "New tickets nobody has picked up yet."
     ],
     [
      "Assigned to Me",
      "Updates and replies on your own tickets."
     ],
     [
      "Everything",
      "Incoming replies on all tickets, whoever they are assigned to."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Watch the Everything filter during the first third of your shift. Clients sometimes add urgent or unrelated requests to an existing ticket; if its technician has not started yet, the reply could sit unnoticed for hours. If something needs immediate attention, step in or get it in front of someone who can help."
   }
  ]
 },
 {
  "id": "quickbooks-inventory",
  "section": "playbooks",
  "icon": "🧾",
  "title": "QuickBooks Product Codes, Inventory & Invoicing",
  "summary": "Use the same QB product code from purchase to invoice; invoice only received inventory; switch codes by our cost.",
  "source": "Alona Taratuta, Accounting (sent to the team 2026-11-02)",
  "updated": "2026-11-02",
  "blocks": [
   {
    "type": "note",
    "text": "QuickBooks (QB) tracks inventory by product code. The code used when an item is purchased must be exactly the same code used when it is sold to the client. A different code creates inventory discrepancies even if the product is the same."
   },
   {
    "type": "sub",
    "text": "1. Switch product codes"
   },
   {
    "type": "p",
    "text": "Three codes, chosen by Club Support’s purchase cost before tax, not by the price we charge the client:"
   },
   {
    "type": "table",
    "rows": [
     [
      "Code",
      "Our purchase cost"
     ],
     [
      "111SWITCH-$0-$500",
      "Less than $500"
     ],
     [
      "111SWITCH-$500-$1000",
      "$500 to $1,000"
     ],
     [
      "111SWITCH-$1000-$UP",
      "Over $1,000"
     ]
    ]
   },
   {
    "type": "sub",
    "text": "2. Invoice only purchased and received inventory"
   },
   {
    "type": "list",
    "items": [
     "Sell only products that have been purchased and received into inventory in QB.",
     "Before issuing a client invoice, check which product code was used for the purchase and use the same one."
    ]
   },
   {
    "type": "p",
    "text": "If the client must be invoiced before the products arrive, do not issue the invoice yourself. Contact Tania or Alona. They will issue a deposit invoice, convert the estimate into the final invoice once everything is received, and apply the deposit against it. This keeps inventory, HST/income tax reporting and CRA compliance correct."
   },
   {
    "type": "sub",
    "text": "3. Old estimates"
   },
   {
    "type": "p",
    "text": "Estimates created with the previous product codes must not be converted to invoices by you. Ask Tania or Alona; they prepare the invoice with the new codes and give it to you to send."
   },
   {
    "type": "sub",
    "text": "4. CSMS ↔ QuickBooks reconciliation"
   },
   {
    "type": "p",
    "text": "CSMS inventory is reconciled against QB, and every discrepancy has to be investigated. To avoid that:"
   },
   {
    "type": "list",
    "items": [
     "Enter every purchase order in CSMS.",
     "Assign the correct client to each order.",
     "Select the correct QB product code.",
     "Use the same code throughout purchasing, receiving and invoicing.",
     "Enter all inventory information accurately and consistently."
    ]
   },
   {
    "type": "sub",
    "text": "5. Office use vs. resale"
   },
   {
    "type": "list",
    "items": [
     "Items for Club Support’s own use: not entered into inventory, whatever their size or value.",
     "Items bought for resale without a client yet: enter them into inventory with the right QB code, and assign them to Club Support in CSMS until the client is known."
    ]
   },
   {
    "type": "p",
    "text": "What decides it is the intended use, not size, cost or whether a client is assigned. See also \"Purchasing Requests\"."
   }
  ]
 },
 {
  "id": "technician-onboarding",
  "section": "policies",
  "icon": "🎓",
  "title": "New Technician Training & Onboarding Program",
  "summary": "5-week program: orientation, shadowing, guided work, solo site visits, sign-off competencies.",
  "source": "Cameron Gray, Service Manager (Onboarding and Training for Technicians.docx, 2026-08-11)",
  "updated": "2026-08-11",
  "blocks": [
   {
    "type": "p",
    "text": "Gives new technicians a structured introduction to the company, our clubs, our processes and the environments we work in. Senior technicians guide, coach and give feedback while evaluating technical ability, communication, professionalism, problem solving and independence. Goal: the technician can confidently attend customer sites, work with key personnel, troubleshoot common issues, follow company procedures and escalate appropriately."
   },
   {
    "type": "table",
    "rows": [
     [
      "Stage",
      "Timeline",
      "Focus"
     ],
     [
      "1",
      "Weeks 1–2",
      "Company, club & process orientation"
     ],
     [
      "2",
      "Weeks 1–2 (overlaps stage 1)",
      "Shadowing & practical technical training"
     ],
     [
      "3",
      "Weeks 3–4",
      "Guided independent work"
     ],
     [
      "4",
      "Week 5",
      "Independent site visits & evaluation"
     ]
    ]
   },
   {
    "type": "sub",
    "text": "Stage 1 — Company, club & process orientation"
   },
   {
    "type": "p",
    "text": "Understand not only how to complete a task but why it is done and how it affects the customer."
   },
   {
    "type": "list",
    "items": [
     "How clubs work: General Management, Controllers/Accounting, Head Pros/Golf Ops, Food & Beverage, Executive Chefs, Golf Course Superintendents, Facilities, Admin staff, Department heads, Membership. How IT issues affect each.",
     "Key contacts: who to contact at each site, who can approve work or changes, who handles which issues, when to escalate, professional boundaries.",
     "Navigating sites: location, access, parking, check-in, who to report to, server rooms and network equipment, where equipment is stored, site security and unique procedures (e.g. check-in at Hamilton Golf & Country Club or Hamilton Cricket Club).",
     "Computer deployment & PXE: preparing workstations, imaging and provisioning, standard configurations, naming, post-deployment configuration, verification, documenting the handover.",
     "CSMS: creating and reviewing tickets, reading ticket history, recording work, updating status, documenting unresolved issues, escalating. Accurate documentation is part of technical support, not admin work."
    ]
   },
   {
    "type": "sub",
    "text": "Stage 2 — Shadowing & practical training"
   },
   {
    "type": "list",
    "items": [
     "Shadowing: preparing for a visit, reviewing tickets before arriving, scoping an issue, systematic troubleshooting, documenting, managing time, knowing when to escalate. Seniors explain the reasoning behind decisions.",
     "Cabling: running, routing and terminating cables, keystone jacks, testing, finding faults, labelling, patch panels, racks, documenting. Work must be neat, safe and maintainable by another technician.",
     "Server rooms & network equipment: racks, patch panels, switches, routers/firewalls, servers, UPS, wireless, telecom equipment. Understand the purpose; do not modify critical infrastructure during initial training.",
     "Customer introductions & site tours with key contacts.",
     "Basic troubleshooting — printers (connectivity, queues, drivers, configuration, hardware vs software), network & cabling (disconnected or faulty cables, connectivity tests, switch ports), phones (handsets, connectivity, PoE, extension/config, when to escalate), workstations (hardware, network, logins, peripherals, software). Aim for a repeatable process, not memorized fixes.",
     "Computer setup with a senior: prepare, connect, deploy, configure, verify connectivity, confirm applications and services, test peripherals, document, confirm ready for the user."
    ]
   },
   {
    "type": "sub",
    "text": "Stage 3 — Guided independent work"
   },
   {
    "type": "p",
    "text": "The new technician leads: reviews tickets, plans the day, chooses the approach, communicates with customers, does and documents the work, decides when to escalate. Seniors stay available but let them try first. Mistakes are learning opportunities if safe procedures are followed and communicated. Seniors assess decision-making (logic, root cause, prioritizing, staying calm, clear communication) and record strengths and development areas to decide any extra training."
   },
   {
    "type": "sub",
    "text": "Stage 4 — Independent site visits & evaluation"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Review the ticket before attending."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Prepare tools and equipment."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Arrive on time."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Follow site-specific check-in."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Work with the right customer contact."
   },
   {
    "type": "step",
    "num": 6,
    "text": "Troubleshoot and resolve where possible."
   },
   {
    "type": "step",
    "num": 7,
    "text": "Escalate appropriately."
   },
   {
    "type": "step",
    "num": 8,
    "text": "Document the work."
   },
   {
    "type": "step",
    "num": 9,
    "text": "Update the CSMS ticket."
   },
   {
    "type": "step",
    "num": 10,
    "text": "Tell the customer the outcome."
   },
   {
    "type": "p",
    "text": "Success is not solving everything alone; it is knowing when and how to escalate. Customer feedback (professionalism, communication, punctuality, attitude, confidence, explanations, responsiveness) is one input. At the end of week 5 there is a formal review meeting with management/senior staff covering performance and the technician’s own feedback on the program."
   },
   {
    "type": "sub",
    "text": "Sign-off competencies"
   },
   {
    "type": "table",
    "rows": [
     [
      "Competency",
      "Required outcome"
     ],
     [
      "Customer communication",
      "Communicates professionally with customers"
     ],
     [
      "Site navigation",
      "Navigates common customer locations independently"
     ],
     [
      "Site procedures",
      "Understands site-specific check-in and access"
     ],
     [
      "CSMS",
      "Manages and documents tickets effectively"
     ],
     [
      "Computer deployment",
      "Performs standard workstation setup"
     ],
     [
      "Cabling",
      "Understands basic installation and termination"
     ],
     [
      "Troubleshooting",
      "Follows a structured process"
     ],
     [
      "Documentation",
      "Writes clear, useful technical notes"
     ],
     [
      "Escalation",
      "Knows when and how to ask for help"
     ],
     [
      "Time management",
      "Manages assigned work effectively"
     ],
     [
      "Professionalism",
      "Represents the company appropriately"
     ],
     [
      "Independence",
      "Does routine site work with limited supervision"
     ]
    ]
   },
   {
    "type": "sub",
    "text": "After onboarding"
   },
   {
    "type": "p",
    "text": "Training continues: advanced networking, server administration, cybersecurity, Microsoft technologies, cloud, VoIP, wireless, hardware deployment, backup and DR, security systems, advanced troubleshooting, customer service, documentation standards. After each onboarding cycle management reviews what worked, what didn’t and what to change, and updates this program."
   }
  ]
 },
 {
  "id": "geopolicy-group-setup",
  "section": "security",
  "icon": "🧱",
  "title": "GeoPolicy-Exclusions Group Setup (per tenant)",
  "summary": "One-time tenant setup: create GeoPolicy-Exclusions, exclude it from the Geo-Block CA policy, enable PIM.",
  "source": "Nikolas Kita, Systems Administrator (GeoPolicy-Setup-Instructions.docx, 2026-03-19)",
  "updated": "2026-03-19",
  "blocks": [
   {
    "type": "p",
    "text": "Every client tenant needs a security group named GeoPolicy-Exclusions, excluded from the geo-block Conditional Access policy and with PIM enabled. Done once per tenant; after that, travel exclusions are scheduled on the group (see \"Geo-Exclusion Requests\"), and users are added and removed automatically."
   },
   {
    "type": "sub",
    "text": "Part 1 — Create the group and add it to the CA policy"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Sign in at entra.microsoft.com with an admin account."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Identity → Groups → All groups → + New group."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Group type: Security. Name: GeoPolicy-Exclusions. Description: \"Users temporarily excluded from the geo restriction Conditional Access policy for approved travel\". Membership type: Assigned. Leave the rest as default and click Create."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Protection → Conditional Access → Policies. Open \"Geo-Block Canada\" (or the policy with \"Geo\" in the name; confirm with the team before proceeding)."
   },
   {
    "type": "step",
    "num": 5,
    "text": "Users → Exclude → Select excluded users and groups → GeoPolicy-Exclusions → Select."
   },
   {
    "type": "step",
    "num": 6,
    "text": "Save. Do not change any other settings in the CA policy; only the Exclude section."
   },
   {
    "type": "sub",
    "text": "Part 2 — Enable PIM on the group"
   },
   {
    "type": "step",
    "num": 1,
    "text": "Identity → Groups → All groups → open GeoPolicy-Exclusions."
   },
   {
    "type": "step",
    "num": 2,
    "text": "Open Privileged Identity Management in the group menu (scroll down or look under Activity)."
   },
   {
    "type": "step",
    "num": 3,
    "text": "Click Enable PIM and confirm with Yes."
   },
   {
    "type": "step",
    "num": 4,
    "text": "Verify you see the \"Eligible assignments\" and \"Active assignments\" tabs."
   },
   {
    "type": "note",
    "text": "If the \"Enable PIM\" button still shows after refreshing, it is a known Microsoft UI bug. If the assignment tabs are visible, setup is complete."
   },
   {
    "type": "sub",
    "text": "Completion checklist"
   },
   {
    "type": "list",
    "items": [
     "GeoPolicy-Exclusions security group created.",
     "Group excluded from the Geo-Block Canada CA policy.",
     "PIM enabled (Eligible/Active assignment tabs visible).",
     "Tenant name and notes logged and reported to the team."
    ]
   },
   {
    "type": "sub",
    "text": "Stop and contact the team if"
   },
   {
    "type": "list",
    "items": [
     "The Geo-Block CA policy cannot be found or has a different name.",
     "PIM is not available in the tenant.",
     "Errors appear when saving the CA policy or enabling PIM.",
     "The group already exists with a different configuration."
    ]
   }
  ]
 }
];
