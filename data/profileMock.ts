export interface ProfileDetailItem {
  label: string;
  value: string;
}

export interface MemberProfileMock {
  id: string;
  fullName: string;
  membershipTitle: string;
  memberSince: string;
  expiryDate: string;
  avatar: string;
  personalDetails: ProfileDetailItem[];
  education: ProfileDetailItem[];
  professionalInfo: ProfileDetailItem[];
}

export const MEMBER_PROFILE_MOCK: MemberProfileMock = {
  id: "member-narin-001",
  fullName: "Narin Suthida",
  membershipTitle: "ASA Member",
  memberSince: "15 Mar 2022",
  expiryDate: "14 Mar 2027",
  avatar: "/images/Avatar.png",
  personalDetails: [
    { label: "Full name", value: "Narin Suthida" },
    { label: "Date of birth", value: "7 July 1995" },
    { label: "Gender", value: "Female" },
    { label: "Nationality", value: "Thailand" },
    { label: "Address", value: "123 Sukhumvit Rd., Bangkok 10110, Thailand" },
    { label: "Phone Number", value: "088-443-4495" },
    { label: "Email", value: "bill.sanders@example.com" },
  ],
  education: [
    { label: "University", value: "Chulalongkorn University" },
    {
      label: "Degree & Graduation Year:",
      value: "Bachelor of Architecture, 2020",
    },
  ],
  professionalInfo: [
    { label: "Job Title", value: "Senior Architect" },
    { label: "Company / Organization", value: "Design Studio Co., Ltd." },
    { label: "License Number", value: "ภ-สถ. 12345" },
  ],
};