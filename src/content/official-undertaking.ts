// The officials' undertaking. Every official accepts it before their role works (has_role() in the
// database checks it). When the wording changes, raise the version here AND in
// official_undertaking_version() (a new migration); every official then accepts again.
export const UNDERTAKING_VERSION = "v1";

export const undertakingIntro =
  "I hold an official role in the Menyenya SDA High School Alumni Association. In that role I undertake to:";

export const undertakingPoints: { t: string; d: string }[] = [
  { t: "Keep members' information confidential", d: "Use members' personal details only for the tasks of my role, and never share them with anyone outside the association or anyone who does not need them for their own role." },
  { t: "Keep data on the platform", d: "Not copy, download, photograph or forward member lists or personal details outside the platform, unless the committee has authorised a specific task (such as an AGM register), and delete those copies when the task is done." },
  { t: "Respect restricted information", d: "Open next of kin, welfare and support-case details only when my role needs it. I understand that every such access is recorded." },
  { t: "Handle money with integrity", d: "Record money accurately and promptly, never receive the association's money into a personal account or number, and direct payments only to the association's or the school's named accounts." },
  { t: "Protect my account", d: "Keep my sign-in to myself, use two-step sign-in when asked, sign out on shared devices, and tell the Chairman or an administrator at once if I think my account or any member's data has been exposed. The association must report serious data breaches to the Data Commissioner within 72 hours." },
  { t: "Declare conflicts of interest", d: "Say so whenever I, my family or my business has an interest in a decision, payment or purchase I handle, and step back from it." },
  { t: "Act in good faith", d: "Follow the constitution, the code of conduct and the privacy policy, and act in the interests of the association and the school." },
  { t: "Hand over at the end of my term", d: "Return or hand over the association's records when my role ends, and stop using any information I had through it." },
];

export const undertakingClose =
  "I understand that breaking this undertaking may lead to my removal from the role and to action under clause 22 of the constitution.";
