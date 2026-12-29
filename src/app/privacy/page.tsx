import type { Metadata } from "next";
import { DraftNote } from "@/components/page-hero";

export const metadata: Metadata = { title: "Privacy policy", description: "How the association looks after your personal information." };

// Version recorded with every acceptance at registration (member_declarations.wording_version "v2" in
// complete_registration()). Change it together with that function when the wording changes.
const PRIVACY_VERSION = "v2";

type Item = { t: "p" | "li" | "sub"; v: string } | { t: "table"; v: string[][] };

// Data Protection and Privacy Policy, version 2.0 (November 2026), prepared by the association's legal adviser.
// One change by decision of the Workstream 1 lead: welfare information covers an emergency contact (next of kin)
// only; the association does not collect dependants' information.
const sections: { h: string; items: Item[] }[] = [
 {
  "h": "1. Introduction",
  "items": [
   {
    "t": "p",
    "v": "Menyenya SDA High School Alumni Association (hereinafter referred to as \"the Association\") is committed to respecting and protecting the privacy, confidentiality and personal information of its members, alumni, officials, donors, volunteers, beneficiaries and other individuals whose information it processes."
   },
   {
    "t": "p",
    "v": "This Data Protection and Privacy Policy establishes the principles, procedures and safeguards governing the collection, use, storage, disclosure, retention and destruction of personal data by the Association."
   },
   {
    "t": "p",
    "v": "The policy has been developed in accordance with the Constitution of Kenya, 2010, the Data Protection Act, 2019, the applicable subsidiary legislation and guidance issued by the Office of the Data Protection Commissioner (ODPC)."
   },
   {
    "t": "p",
    "v": "The Association recognises that personal information is entrusted to it and must be handled responsibly, lawfully, securely and transparently."
   }
  ]
 },
 {
  "h": "2. Identity and Responsibility",
  "items": [
   {
    "t": "p",
    "v": "The Menyenya SDA High School Alumni Association is responsible for determining the purposes and means of processing personal data collected through its membership platform, official communications and Association activities."
   },
   {
    "t": "p",
    "v": "For purposes of the Data Protection Act, 2019, the Association acts as a Data Controller in relation to personal information for which it determines the purposes and means of processing."
   },
   {
    "t": "p",
    "v": "Where the Association processes personal data solely on documented instructions from another organisation, it shall comply with the applicable obligations of a Data Processor."
   },
   {
    "t": "p",
    "v": "The Association shall maintain appropriate organisational and technical measures to ensure compliance with applicable data protection requirements."
   },
   {
    "t": "p",
    "v": "Contact details:"
   },
   {
    "t": "p",
    "v": "Data Protection and Privacy Officer"
   },
   {
    "t": "p",
    "v": "Menyenya SDA High School Alumni Association"
   },
   {
    "t": "p",
    "v": "Email: info@menyenyaalumni.or.ke"
   },
   {
    "t": "p",
    "v": "Website: www.menyenyaalumni.or.ke"
   },
   {
    "t": "p",
    "v": "A dedicated privacy contact address shall be published once established."
   }
  ]
 },
 {
  "h": "3. Scope and Application",
  "items": [
   {
    "t": "p",
    "v": "This policy applies to:"
   },
   {
    "t": "li",
    "v": "a. All registered members and former members of the Association."
   },
   {
    "t": "li",
    "v": "b. Alumni, honorary members, associate members and other individuals interacting with the Association."
   },
   {
    "t": "li",
    "v": "c. Members of the Management Committee, Trustees, class representatives and special committees."
   },
   {
    "t": "li",
    "v": "d. Donors, sponsors, volunteers, mentors and fundraising participants."
   },
   {
    "t": "li",
    "v": "e. Individuals participating in the Association's welfare programmes."
   },
   {
    "t": "li",
    "v": "f. Students and beneficiaries participating in programmes supported by the Association."
   },
   {
    "t": "li",
    "v": "g. Employees, consultants, contractors, technology providers and other persons authorised to access Association information."
   },
   {
    "t": "p",
    "v": "The policy applies to information collected through the website, mobile devices, email, electronic communications, physical forms, meetings, events, fundraising activities and any other means through which the Association obtains personal information."
   }
  ]
 },
 {
  "h": "4. Definitions",
  "items": [
   {
    "t": "p",
    "v": "For purposes of this policy:"
   },
   {
    "t": "p",
    "v": "Personal data: Any information relating to an identified or identifiable natural person."
   },
   {
    "t": "p",
    "v": "Sensitive personal data: Personal data requiring enhanced protection under the Data Protection Act, including information relating to health, family circumstances, marital status, religious beliefs, genetic information and other categories protected by law."
   },
   {
    "t": "p",
    "v": "Data Subject: An individual whose personal information is collected or processed."
   },
   {
    "t": "p",
    "v": "Data Controller: The person or organisation that determines the purposes and means of processing personal data."
   },
   {
    "t": "p",
    "v": "Data Processor: A person or organisation that processes personal data on behalf of a Data Controller."
   },
   {
    "t": "p",
    "v": "Consent: A freely given, specific, informed and unequivocal indication of an individual's wishes through a statement or clear affirmative action."
   },
   {
    "t": "p",
    "v": "Processing: Any operation performed on personal data, including collection, recording, storage, retrieval, use, disclosure, transmission, modification, restriction or deletion."
   }
  ]
 },
 {
  "h": "5. Principles Governing Data Processing",
  "items": [
   {
    "t": "p",
    "v": "The Association shall observe the following principles:"
   },
   {
    "t": "li",
    "v": "a. Lawfulness, fairness and transparency: Personal data shall be processed lawfully, fairly and transparently."
   },
   {
    "t": "li",
    "v": "b. Purpose limitation: Information shall only be collected for specified, explicit and legitimate purposes."
   },
   {
    "t": "li",
    "v": "c. Data minimisation: Only information necessary for the intended purpose shall be collected."
   },
   {
    "t": "li",
    "v": "d. Accuracy: Information shall be maintained accurately and updated where necessary."
   },
   {
    "t": "li",
    "v": "e. Storage limitation: Personal information shall not be retained longer than necessary."
   },
   {
    "t": "li",
    "v": "f. Confidentiality and security: Appropriate measures shall be implemented to prevent unauthorised access, disclosure, alteration, destruction or loss."
   },
   {
    "t": "li",
    "v": "g. Accountability: The Association shall maintain records demonstrating compliance with its data protection obligations."
   },
   {
    "t": "li",
    "v": "h. Privacy by design and default: Data protection shall be incorporated into the design and operation of the membership platform and all Association programmes."
   }
  ]
 },
 {
  "h": "6. Personal Information Collected",
  "items": [
   {
    "t": "p",
    "v": "The Association may collect the following categories of information, depending on the services and activities in which an individual participates."
   },
   {
    "t": "sub",
    "v": "6.1 Membership information"
   },
   {
    "t": "p",
    "v": "During registration, the Association may collect:"
   },
   {
    "t": "li",
    "v": "a. Full name."
   },
   {
    "t": "li",
    "v": "b. Email address."
   },
   {
    "t": "li",
    "v": "c. Telephone number and country code."
   },
   {
    "t": "li",
    "v": "d. Alumni status or relationship with the school."
   },
   {
    "t": "li",
    "v": "e. Class or year of attendance."
   },
   {
    "t": "li",
    "v": "f. Years of attendance at Menyenya SDA High School."
   },
   {
    "t": "li",
    "v": "g. County, region or general geographical location."
   },
   {
    "t": "li",
    "v": "h. Profession, occupation or current area of engagement."
   },
   {
    "t": "li",
    "v": "i. Membership category and status."
   },
   {
    "t": "li",
    "v": "j. Membership application, subscription and administrative records."
   },
   {
    "t": "sub",
    "v": "6.2 Optional profile information"
   },
   {
    "t": "p",
    "v": "Where a member voluntarily provides it, the Association may collect:"
   },
   {
    "t": "li",
    "v": "a. Profile photograph."
   },
   {
    "t": "li",
    "v": "b. Professional biography or work summary."
   },
   {
    "t": "li",
    "v": "c. Employer or business details."
   },
   {
    "t": "li",
    "v": "d. Professional qualifications and skills."
   },
   {
    "t": "li",
    "v": "e. LinkedIn or other professional links."
   },
   {
    "t": "li",
    "v": "f. Mentorship interests and preferences."
   },
   {
    "t": "p",
    "v": "The provision of optional profile information shall not be a condition of membership."
   },
   {
    "t": "sub",
    "v": "6.3 Welfare programme information"
   },
   {
    "t": "p",
    "v": "Where an individual voluntarily applies to participate in a welfare programme, the Association may collect information reasonably necessary to administer that programme, including:"
   },
   {
    "t": "li",
    "v": "a. Emergency contact (next of kin) details."
   },
   {
    "t": "li",
    "v": "b. Details of the welfare circumstances giving rise to the application."
   },
   {
    "t": "li",
    "v": "c. Relevant health or medical information, where necessary."
   },
   {
    "t": "li",
    "v": "d. Supporting documents reasonably required to assess the application."
   },
   {
    "t": "p",
    "v": "The Association shall treat all such information as confidential and apply enhanced safeguards."
   },
   {
    "t": "p",
    "v": "Information about an emergency contact (next of kin) shall only be collected to the extent necessary. The Association shall take reasonable steps to inform that individual and establish an appropriate lawful basis for the processing."
   },
   {
    "t": "sub",
    "v": "6.4 Donations and financial contributions"
   },
   {
    "t": "p",
    "v": "The Association may collect:"
   },
   {
    "t": "li",
    "v": "a. Donor or contributor name."
   },
   {
    "t": "li",
    "v": "b. Contact information."
   },
   {
    "t": "li",
    "v": "c. Amount donated or pledged."
   },
   {
    "t": "li",
    "v": "d. Intended cause or project."
   },
   {
    "t": "li",
    "v": "e. Payment reference and transaction details."
   },
   {
    "t": "li",
    "v": "f. Receipt and accounting information."
   },
   {
    "t": "p",
    "v": "Financial information shall be accessed only by officials authorised to administer the relevant financial records."
   },
   {
    "t": "sub",
    "v": "6.5 Authentication information"
   },
   {
    "t": "p",
    "v": "Where a member uses Google or LinkedIn authentication, the Association may receive information authorised through the relevant authentication process, such as name, email address and profile photograph."
   },
   {
    "t": "p",
    "v": "The Association shall request only the permissions necessary for authentication and shall not publish information or undertake activities on the member's behalf without authorisation."
   },
   {
    "t": "p",
    "v": "Authentication providers may independently process personal data under their own privacy policies."
   },
   {
    "t": "sub",
    "v": "6.6 Technical and security information"
   },
   {
    "t": "p",
    "v": "The platform may automatically collect:"
   },
   {
    "t": "li",
    "v": "a. IP addresses."
   },
   {
    "t": "li",
    "v": "b. Device and browser information."
   },
   {
    "t": "li",
    "v": "c. Login dates and times."
   },
   {
    "t": "li",
    "v": "d. Authentication and access logs."
   },
   {
    "t": "li",
    "v": "e. Security events and attempted unauthorised access."
   },
   {
    "t": "li",
    "v": "f. Necessary cookie and session information."
   },
   {
    "t": "p",
    "v": "Such information shall be used for security, troubleshooting, fraud prevention and platform administration."
   }
  ]
 },
 {
  "h": "7. Purposes and Lawful Bases for Processing",
  "items": [
   {
    "t": "p",
    "v": "The Association shall only process personal information where an appropriate lawful basis exists under the Data Protection Act."
   },
   {
    "t": "table",
    "v": [
     [
      "Purpose",
      "Lawful basis"
     ],
     [
      "Membership registration and administration",
      "Membership relationship, contractual necessity and legitimate interests, as applicable"
     ],
     [
      "Maintaining the alumni register",
      "Membership administration and legitimate interests"
     ],
     [
      "Class and regional coordination",
      "Membership administration and legitimate interests"
     ],
     [
      "Financial records and statutory accounting",
      "Applicable legal obligations and legitimate interests"
     ],
     [
      "Platform security and access management",
      "Legitimate interests"
     ],
     [
      "Welfare programme administration",
      "Appropriate lawful basis, including specific consent and any applicable statutory ground"
     ],
     [
      "Email newsletters and promotional updates",
      "Consent"
     ],
     [
      "WhatsApp updates",
      "Consent"
     ],
     [
      "Public member profiles",
      "Consent"
     ],
     [
      "Disclosure of information to authorised third-party service providers",
      "Necessary processing under an appropriate lawful basis and contractual safeguards"
     ],
     [
      "Student support and beneficiary programmes",
      "Appropriate lawful basis, including the requirements governing children's personal data"
     ]
    ]
   },
   {
    "t": "p",
    "v": "The Association shall not rely on consent where another lawful basis is more appropriate."
   },
   {
    "t": "p",
    "v": "Where consent is relied upon, it shall be obtained separately for each optional purpose and recorded appropriately."
   }
  ]
 },
 {
  "h": "8. Disclosure and Access to Personal Information",
  "items": [
   {
    "t": "sub",
    "v": "8.1 Member directory"
   },
   {
    "t": "p",
    "v": "Registered members may access the internal alumni directory subject to appropriate authentication and access controls."
   },
   {
    "t": "p",
    "v": "The ordinary member directory may display:"
   },
   {
    "t": "li",
    "v": "a. Member's name."
   },
   {
    "t": "li",
    "v": "b. Alumni class or year."
   },
   {
    "t": "li",
    "v": "c. General region."
   },
   {
    "t": "li",
    "v": "d. Profile photograph, where the member has authorised its display."
   },
   {
    "t": "li",
    "v": "e. Professional summary, where the member has authorised its display."
   },
   {
    "t": "p",
    "v": "A member may change their directory preferences through their account or by contacting the Data Protection and Privacy Officer."
   },
   {
    "t": "sub",
    "v": "8.2 Telephone numbers and email addresses"
   },
   {
    "t": "p",
    "v": "Telephone numbers and email addresses shall not be publicly displayed by default."
   },
   {
    "t": "p",
    "v": "A member may separately authorise their contact details to be visible to:"
   },
   {
    "t": "li",
    "v": "a. Members of their class; or"
   },
   {
    "t": "li",
    "v": "b. All registered members."
   },
   {
    "t": "p",
    "v": "Such authorisation shall be voluntary, specific and capable of withdrawal."
   },
   {
    "t": "sub",
    "v": "8.3 Public profiles"
   },
   {
    "t": "p",
    "v": "A public profile shall remain disabled by default."
   },
   {
    "t": "p",
    "v": "Where a member expressly opts in, the Association may publish the information specified in the member's public profile consent."
   },
   {
    "t": "p",
    "v": "The member may withdraw consent and request removal of the profile."
   },
   {
    "t": "p",
    "v": "The Association shall take reasonable steps to remove the information from its controlled platforms. It cannot guarantee the deletion of information independently copied, downloaded, indexed or redistributed by third parties."
   },
   {
    "t": "sub",
    "v": "8.4 Officials and class representatives"
   },
   {
    "t": "p",
    "v": "The Management Committee, Trustees, Welfare Coordinator, Treasurer, Secretary and class representatives shall only access personal information necessary for their assigned responsibilities."
   },
   {
    "t": "p",
    "v": "Class representatives shall not be entitled to unrestricted access to the entire membership database or welfare records merely because of their representative position."
   },
   {
    "t": "sub",
    "v": "8.5 Welfare information"
   },
   {
    "t": "p",
    "v": "Welfare records shall be maintained separately from the general membership database."
   },
   {
    "t": "p",
    "v": "Access shall be restricted to the Welfare Coordinator and other specifically authorised officials who require the information for a legitimate welfare purpose."
   },
   {
    "t": "p",
    "v": "Access to such records shall be logged and subject to confidentiality obligations."
   },
   {
    "t": "sub",
    "v": "8.6 Third-party disclosure"
   },
   {
    "t": "p",
    "v": "The Association shall not sell, rent or commercially exploit members' personal information."
   },
   {
    "t": "p",
    "v": "Disclosure to third parties shall only occur:"
   },
   {
    "t": "li",
    "v": "a. Where the individual has provided appropriate consent."
   },
   {
    "t": "li",
    "v": "b. Where necessary for an Association activity and supported by a lawful basis."
   },
   {
    "t": "li",
    "v": "c. Where required by law, a court order or a lawful regulatory request."
   },
   {
    "t": "li",
    "v": "d. Where necessary to protect vital interests, subject to applicable law."
   },
   {
    "t": "li",
    "v": "e. Where required for the performance of a service by an authorised Data Processor."
   },
   {
    "t": "p",
    "v": "All such disclosure shall be limited to the information reasonably necessary for the relevant purpose."
   }
  ]
 },
 {
  "h": "9. Third-Party Service Providers",
  "items": [
   {
    "t": "p",
    "v": "The Association may engage third-party technology providers to operate its membership platform and related services."
   },
   {
    "t": "p",
    "v": "These may include:"
   },
   {
    "t": "li",
    "v": "a. Supabase — database and file storage."
   },
   {
    "t": "li",
    "v": "b. Vercel — website hosting and deployment."
   },
   {
    "t": "li",
    "v": "c. Resend — electronic mail and authentication communications."
   },
   {
    "t": "li",
    "v": "d. Google — authentication services."
   },
   {
    "t": "li",
    "v": "e. LinkedIn — authentication services."
   },
   {
    "t": "p",
    "v": "The Association shall:"
   },
   {
    "t": "li",
    "v": "i. Assess the privacy and security arrangements of each provider."
   },
   {
    "t": "li",
    "v": "ii. Enter into appropriate data processing agreements where the provider acts as a Data Processor."
   },
   {
    "t": "li",
    "v": "iii. Establish the geographical location of storage and processing."
   },
   {
    "t": "li",
    "v": "iv. Review applicable sub-processing arrangements."
   },
   {
    "t": "li",
    "v": "v. Restrict provider access to information necessary for the contracted service."
   },
   {
    "t": "li",
    "v": "vi. Require appropriate confidentiality and security safeguards."
   },
   {
    "t": "li",
    "v": "vii. Ensure that information is not used by a provider for unauthorised purposes."
   },
   {
    "t": "li",
    "v": "viii. Ensure appropriate deletion or return of information upon termination of the service, subject to applicable legal obligations."
   },
   {
    "t": "p",
    "v": "The Association acknowledges that some providers may process information outside Kenya."
   },
   {
    "t": "p",
    "v": "Any cross-border transfer shall be undertaken in accordance with sections 48 and 49 of the Data Protection Act and applicable regulations, including the use of appropriate safeguards or another legally permitted transfer mechanism."
   },
   {
    "t": "p",
    "v": "Where sensitive personal data is involved, additional safeguards shall be implemented."
   },
   {
    "t": "p",
    "v": "The Association shall maintain a register of providers, transfer destinations, processing purposes and applicable safeguards."
   }
  ]
 },
 {
  "h": "10. Welfare Programme Confidentiality",
  "items": [
   {
    "t": "p",
    "v": "The Association recognises that welfare information may expose individuals and their families to embarrassment, discrimination, financial exploitation or other harm if improperly disclosed."
   },
   {
    "t": "p",
    "v": "Accordingly:"
   },
   {
    "t": "li",
    "v": "a. Participation in a welfare programme shall be voluntary."
   },
   {
    "t": "li",
    "v": "b. Welfare information shall only be collected where reasonably necessary."
   },
   {
    "t": "li",
    "v": "c. Each applicant shall receive a separate welfare privacy notice."
   },
   {
    "t": "li",
    "v": "d. Access shall be restricted to specifically authorised officials."
   },
   {
    "t": "li",
    "v": "e. Welfare information shall not be circulated through general WhatsApp groups or ordinary alumni communication channels."
   },
   {
    "t": "li",
    "v": "f. Welfare information shall not be disclosed during general meetings except in anonymised or aggregated form, unless there is a lawful basis and a justified need for disclosure."
   },
   {
    "t": "li",
    "v": "g. Supporting documents shall be stored securely and retained only for an approved period."
   },
   {
    "t": "li",
    "v": "h. Officials shall not photograph, download, forward or reproduce welfare documents for personal purposes."
   },
   {
    "t": "li",
    "v": "i. Any suspected unauthorised access or disclosure shall immediately be reported under the Association's breach response procedure."
   }
  ]
 },
 {
  "h": "11. Students and Child Beneficiaries",
  "items": [
   {
    "t": "p",
    "v": "The Association may support educational programmes, mentorship, scholarships and the Keep a Child in School fund."
   },
   {
    "t": "p",
    "v": "The Association recognises the enhanced protection required for children's personal data."
   },
   {
    "t": "p",
    "v": "Where the Association processes personal data relating to a child:"
   },
   {
    "t": "li",
    "v": "a. The processing shall comply with section 33 of the Data Protection Act and the applicable regulations."
   },
   {
    "t": "li",
    "v": "b. Verifiable consent of the parent or lawful guardian shall be obtained where required."
   },
   {
    "t": "li",
    "v": "c. The child's best interests shall be the primary consideration."
   },
   {
    "t": "li",
    "v": "d. Information shall be limited to what is necessary for the programme."
   },
   {
    "t": "li",
    "v": "e. The child's identity shall not be unnecessarily disclosed."
   },
   {
    "t": "li",
    "v": "f. Medical, financial and family circumstances shall be treated as confidential."
   },
   {
    "t": "li",
    "v": "g. Public reports shall use anonymised information wherever practicable."
   },
   {
    "t": "li",
    "v": "h. Photographs and videos shall only be published following the required school and parental or guardian authorisations."
   },
   {
    "t": "li",
    "v": "i. The child shall be treated with dignity and shall not be subjected to humiliating, exploitative or discriminatory publicity."
   },
   {
    "t": "p",
    "v": "Refusal to consent to publication shall not prejudice a child's eligibility for assistance."
   },
   {
    "t": "p",
    "v": "Where the school and Association jointly determine the purposes and means of processing, they shall document their respective responsibilities."
   }
  ]
 },
 {
  "h": "12. Security Safeguards",
  "items": [
   {
    "t": "p",
    "v": "The Association shall implement appropriate technical and organisational measures to protect personal information against accidental loss, destruction, alteration, unauthorised access or disclosure."
   },
   {
    "t": "p",
    "v": "These shall include:"
   },
   {
    "t": "sub",
    "v": "12.1 Technical safeguards"
   },
   {
    "t": "li",
    "v": "a. Secure website connections using HTTPS/TLS."
   },
   {
    "t": "li",
    "v": "b. Encryption of sensitive information in transit and at rest, where supported."
   },
   {
    "t": "li",
    "v": "c. Strong password requirements."
   },
   {
    "t": "li",
    "v": "d. Multi-factor authentication for privileged accounts."
   },
   {
    "t": "li",
    "v": "e. Role-based access controls."
   },
   {
    "t": "li",
    "v": "f. Secure authentication and session management."
   },
   {
    "t": "li",
    "v": "g. Regular software updates and security patches."
   },
   {
    "t": "li",
    "v": "h. Database access restrictions."
   },
   {
    "t": "li",
    "v": "i. Secure backups and recovery arrangements."
   },
   {
    "t": "li",
    "v": "j. Audit logs recording access to sensitive records."
   },
   {
    "t": "li",
    "v": "k. Periodic vulnerability assessments and security testing."
   },
   {
    "t": "li",
    "v": "l. Appropriate protections against automated attacks, credential theft and unauthorised account access."
   },
   {
    "t": "sub",
    "v": "12.2 Organisational safeguards"
   },
   {
    "t": "li",
    "v": "a. Written confidentiality agreements for officials and authorised personnel."
   },
   {
    "t": "li",
    "v": "b. Data protection training."
   },
   {
    "t": "li",
    "v": "c. An access authorisation register."
   },
   {
    "t": "li",
    "v": "d. A data breach response procedure."
   },
   {
    "t": "li",
    "v": "e. A records retention and destruction schedule."
   },
   {
    "t": "li",
    "v": "f. Periodic review of user permissions."
   },
   {
    "t": "li",
    "v": "g. Secure disposal of physical and electronic records."
   },
   {
    "t": "li",
    "v": "h. A prohibition on unauthorised sharing of member information."
   },
   {
    "t": "li",
    "v": "i. Documented approval for bulk data exports."
   },
   {
    "t": "li",
    "v": "j. Periodic compliance reviews by the Management Committee."
   },
   {
    "t": "p",
    "v": "The Association shall ensure that officials cease to have access to the platform immediately upon the expiry of their authority, resignation, removal or cessation of their respective offices."
   }
  ]
 },
 {
  "h": "13. Data Retention and Destruction",
  "items": [
   {
    "t": "p",
    "v": "Personal information shall only be retained for as long as reasonably necessary for the purpose for which it was collected or as required by applicable law."
   },
   {
    "t": "p",
    "v": "The Association shall implement the following retention schedule:"
   },
   {
    "t": "table",
    "v": [
     [
      "Record category",
      "Standard retention period"
     ],
     [
      "Active membership records",
      "Duration of membership"
     ],
     [
      "Former member's directory profile",
      "Removal within 12 months of exit"
     ],
     [
      "Essential membership and dispute records",
      "Up to 6 years after cessation, where justified"
     ],
     [
      "Accounting and financial records",
      "At least 7 years, subject to applicable statutory requirements"
     ],
     [
      "Welfare application documents",
      "Normally 2 years after closure"
     ],
     [
      "Platform access logs",
      "Normally 12 months"
     ],
     [
      "Consent and withdrawal records",
      "For the period necessary to demonstrate compliance and defend claims"
     ],
     [
      "Security incident and breach records",
      "In accordance with the approved compliance retention schedule"
     ]
    ]
   },
   {
    "t": "p",
    "v": "The Association may retain information for a longer period where required by law, an ongoing investigation, a court order, a genuine legal claim or a documented legal preservation requirement."
   },
   {
    "t": "p",
    "v": "Upon expiry of the applicable retention period, information shall be securely destroyed, deleted or anonymised."
   },
   {
    "t": "p",
    "v": "Deletion requests shall not override statutory financial recordkeeping obligations or other lawful preservation requirements."
   }
  ]
 },
 {
  "h": "14. Rights of Data Subjects",
  "items": [
   {
    "t": "p",
    "v": "Every individual whose personal data is processed by the Association shall enjoy the rights conferred under the Data Protection Act, 2019."
   },
   {
    "t": "p",
    "v": "These include:"
   },
   {
    "t": "li",
    "v": "a. The right to be informed about the processing of personal data."
   },
   {
    "t": "li",
    "v": "b. The right to access personal information."
   },
   {
    "t": "li",
    "v": "c. The right to object to processing."
   },
   {
    "t": "li",
    "v": "d. The right to correction of inaccurate or misleading information."
   },
   {
    "t": "li",
    "v": "e. The right to deletion of false or misleading information."
   },
   {
    "t": "li",
    "v": "f. The right to withdraw consent where processing is based on consent."
   },
   {
    "t": "li",
    "v": "g. The right to data portability, where applicable."
   },
   {
    "t": "li",
    "v": "h. The right to seek restriction of processing where applicable."
   },
   {
    "t": "p",
    "v": "A member may exercise these rights by submitting a request to the Data Protection and Privacy Officer through the Association's official communication channels."
   },
   {
    "t": "p",
    "v": "The Association shall verify the identity and authority of the requester and respond within the applicable statutory period."
   },
   {
    "t": "p",
    "v": "The exercise of these rights shall not automatically require the Association to destroy information that it is legally required to retain."
   }
  ]
 },
 {
  "h": "15. Consent and Withdrawal",
  "items": [
   {
    "t": "p",
    "v": "Where the Association relies on consent, such consent shall be:"
   },
   {
    "t": "li",
    "v": "a. Freely given."
   },
   {
    "t": "li",
    "v": "b. Specific."
   },
   {
    "t": "li",
    "v": "c. Informed."
   },
   {
    "t": "li",
    "v": "d. Unambiguous."
   },
   {
    "t": "li",
    "v": "e. Demonstrable and properly recorded."
   },
   {
    "t": "p",
    "v": "The Association shall not bundle optional permissions into a compulsory membership consent."
   },
   {
    "t": "p",
    "v": "Members may withdraw their consent at any time by changing their preferences through the platform or contacting the Data Protection and Privacy Officer."
   },
   {
    "t": "p",
    "v": "Withdrawal shall not affect the lawfulness of processing undertaken before withdrawal."
   },
   {
    "t": "p",
    "v": "Where withdrawal affects an optional service, that service may cease to be available."
   }
  ]
 },
 {
  "h": "16. Personal Data Breach Management",
  "items": [
   {
    "t": "p",
    "v": "A personal data breach includes unauthorised access, disclosure, loss, alteration, destruction or exposure of personal information."
   },
   {
    "t": "p",
    "v": "Any official, employee, volunteer or service provider who becomes aware of a suspected breach shall report it immediately to the Data Protection and Privacy Officer."
   },
   {
    "t": "p",
    "v": "The Association shall:"
   },
   {
    "t": "li",
    "v": "a. Record the date and circumstances of the incident."
   },
   {
    "t": "li",
    "v": "b. Contain the breach and prevent further unauthorised access."
   },
   {
    "t": "li",
    "v": "c. Identify the categories and approximate number of affected individuals."
   },
   {
    "t": "li",
    "v": "d. Assess the likelihood and seriousness of harm."
   },
   {
    "t": "li",
    "v": "e. Preserve relevant evidence and system logs."
   },
   {
    "t": "li",
    "v": "f. Notify the Data Commissioner within the statutory 72-hour period where the breach presents a real risk of harm to data subjects."
   },
   {
    "t": "li",
    "v": "g. Communicate the breach to affected individuals in writing within a reasonably practical period, subject to applicable statutory provisions."
   },
   {
    "t": "li",
    "v": "h. Require processors to notify the Association without undue delay and, where reasonably practicable, within 48 hours of becoming aware of a breach."
   },
   {
    "t": "li",
    "v": "i. Document the investigation, mitigation measures and remedial actions."
   },
   {
    "t": "li",
    "v": "j. Review the incident and implement measures to prevent recurrence."
   },
   {
    "t": "p",
    "v": "The Association shall not conceal or suppress a reportable data breach."
   }
  ]
 },
 {
  "h": "17. Cookies and Website Tracking",
  "items": [
   {
    "t": "p",
    "v": "The website may use essential cookies required for authentication, security and platform functionality."
   },
   {
    "t": "p",
    "v": "Non-essential analytics, tracking or advertising cookies shall only be activated following the required notice and consent."
   },
   {
    "t": "p",
    "v": "Members shall be provided with an appropriate mechanism to manage their cookie preferences."
   },
   {
    "t": "p",
    "v": "The Association shall not use tracking technologies to profile members for unrelated commercial purposes."
   }
  ]
 },
 {
  "h": "18. Complaints and Regulatory Oversight",
  "items": [
   {
    "t": "p",
    "v": "Any individual who believes that their personal information has been processed unlawfully may submit a complaint to the Association."
   },
   {
    "t": "p",
    "v": "The Association shall investigate complaints promptly and take appropriate remedial action."
   },
   {
    "t": "p",
    "v": "Where an individual remains dissatisfied, they may lodge a complaint with the Office of the Data Protection Commissioner."
   },
   {
    "t": "p",
    "v": "Office of the Data Protection Commissioner:"
   },
   {
    "t": "p",
    "v": "Website: www.odpc.go.ke"
   }
  ]
 },
 {
  "h": "19. Responsibilities of Officials",
  "items": [
   {
    "t": "p",
    "v": "All members of the Management Committee, Trustees, class representatives, special committees and other authorised persons shall:"
   },
   {
    "t": "li",
    "v": "a. Observe this policy."
   },
   {
    "t": "li",
    "v": "b. Access information only within the scope of their authority."
   },
   {
    "t": "li",
    "v": "c. Maintain confidentiality."
   },
   {
    "t": "li",
    "v": "d. Avoid unnecessary collection or circulation of personal information."
   },
   {
    "t": "li",
    "v": "e. Protect passwords and authentication credentials."
   },
   {
    "t": "li",
    "v": "f. Report suspected breaches immediately."
   },
   {
    "t": "li",
    "v": "g. Return or securely delete Association records upon cessation of their duties, subject to lawful retention requirements."
   },
   {
    "t": "li",
    "v": "h. Execute the Association's Data Protection and Confidentiality Undertaking."
   },
   {
    "t": "p",
    "v": "An official who deliberately or negligently discloses personal information contrary to this policy may be subjected to appropriate disciplinary action, removal of access privileges and any other lawful action."
   }
  ]
 },
 {
  "h": "20. Data Protection Officer",
  "items": [
   {
    "t": "p",
    "v": "The Association shall designate a Data Protection and Privacy Officer responsible for coordinating the implementation of this policy."
   },
   {
    "t": "p",
    "v": "The officer shall:"
   },
   {
    "t": "li",
    "v": "a. Advise the Management Committee on compliance."
   },
   {
    "t": "li",
    "v": "b. Maintain records of processing activities."
   },
   {
    "t": "li",
    "v": "c. Coordinate member requests."
   },
   {
    "t": "li",
    "v": "d. Maintain the consent register."
   },
   {
    "t": "li",
    "v": "e. Monitor third-party processing arrangements."
   },
   {
    "t": "li",
    "v": "f. Coordinate breach investigations."
   },
   {
    "t": "li",
    "v": "g. Conduct periodic reviews of access permissions."
   },
   {
    "t": "li",
    "v": "h. Facilitate training and awareness."
   },
   {
    "t": "li",
    "v": "i. Coordinate engagement with the ODPC."
   },
   {
    "t": "p",
    "v": "Where section 24 of the Act requires a formally designated Data Protection Officer, the Association shall make the necessary appointment."
   }
  ]
 },
 {
  "h": "21. Policy Review and Amendment",
  "items": [
   {
    "t": "p",
    "v": "This policy shall be reviewed at least annually and whenever there is a material change in:"
   },
   {
    "t": "li",
    "v": "a. Applicable data protection legislation."
   },
   {
    "t": "li",
    "v": "b. The Association's membership platform."
   },
   {
    "t": "li",
    "v": "c. Categories of information collected."
   },
   {
    "t": "li",
    "v": "d. Processing purposes."
   },
   {
    "t": "li",
    "v": "e. Third-party service providers."
   },
   {
    "t": "li",
    "v": "f. Cross-border data transfer arrangements."
   },
   {
    "t": "li",
    "v": "g. Welfare and student beneficiary programmes."
   },
   {
    "t": "p",
    "v": "Material amendments shall be communicated to affected individuals."
   },
   {
    "t": "p",
    "v": "Where a change requires fresh consent, the Association shall obtain such consent before commencing the affected processing activity."
   }
  ]
 }
];

export default function PrivacyPage() {
  return (
    <article className="section max-w-3xl pb-16 pt-12 lg:pt-16">
      <h1 className="text-4xl font-bold sm:text-5xl">Data protection and privacy policy</h1>
      <p className="mt-3 text-ink-soft">
        Version {PRIVACY_VERSION} (November 2026). Policy owner: the Management Committee. Responsible officer: the Data Protection
        and Privacy Officer. Reviewed every year, or sooner if the law or how we use information changes.
      </p>
      <div className="mt-6">
        <DraftNote>the Management Committee approves this policy and sets its effective date before registration opens.</DraftNote>
      </div>
      <div className="mt-10 flex flex-col gap-10">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl font-bold">{s.h}</h2>
            <div className="mt-3 flex flex-col gap-3 text-[1.0625rem] leading-relaxed">
              {s.items.map((x, i) =>
                x.t === "table" ? (
                  <div key={i} className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[0.95rem]">
                      <thead>
                        <tr>{x.v[0].map((c) => <th key={c} className="border-b-2 border-line py-2 pr-4 font-semibold">{c}</th>)}</tr>
                      </thead>
                      <tbody>
                        {x.v.slice(1).map((r) => (
                          <tr key={r[0]}>{r.map((c, j) => <td key={j} className="border-b border-line py-2 pr-4 align-top">{c}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : x.t === "sub" ? (
                  <h3 key={i} className="mt-2 text-lg font-bold">{x.v}</h3>
                ) : (
                  <p key={i} className={x.t === "li" ? "pl-6" : undefined}>{x.v}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
