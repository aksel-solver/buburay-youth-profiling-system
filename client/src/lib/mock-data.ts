export interface YouthProfile {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  birthdate: string; // ISO date string
  address: string;
  contactNumber: string;
  email: string;
  educationLevel: "Elementary" | "High School" | "College" | "Vocational" | "Out of School";
  employmentStatus: "Employed" | "Unemployed" | "Student" | "Self-Employed";
  skills: string[];
  interests: string[];
  registeredAt: string;
}

export const MOCK_YOUTH_DATA: YouthProfile[] = [
  {
    id: "1",
    firstName: "Juan",
    lastName: "Dela Cruz",
    age: 21,
    gender: "Male",
    birthdate: "2003-05-15",
    address: "Purok 1, Brgy. San Jose",
    contactNumber: "09123456789",
    email: "juan.delacruz@example.com",
    educationLevel: "College",
    employmentStatus: "Student",
    skills: ["Programming", "Graphic Design"],
    interests: ["Technology", "Basketball"],
    registeredAt: "2024-01-10T08:00:00Z",
  },
  {
    id: "2",
    firstName: "Maria",
    lastName: "Santos",
    age: 19,
    gender: "Female",
    birthdate: "2005-08-20",
    address: "Purok 3, Brgy. San Jose",
    contactNumber: "09987654321",
    email: "maria.santos@example.com",
    educationLevel: "College",
    employmentStatus: "Student",
    skills: ["Communication", "Leadership"],
    interests: ["Community Service", "Reading"],
    registeredAt: "2024-01-12T09:30:00Z",
  },
  {
    id: "3",
    firstName: "Pedro",
    lastName: "Reyes",
    age: 24,
    gender: "Male",
    birthdate: "2000-02-10",
    address: "Purok 2, Brgy. San Jose",
    contactNumber: "09123456788",
    email: "pedro.reyes@example.com",
    educationLevel: "Vocational",
    employmentStatus: "Employed",
    skills: ["Welding", "Carpentry"],
    interests: ["Construction", "Music"],
    registeredAt: "2024-01-15T10:15:00Z",
  },
  {
    id: "4",
    firstName: "Ana",
    lastName: "Lim",
    age: 22,
    gender: "Female",
    birthdate: "2002-11-05",
    address: "Purok 4, Brgy. San Jose",
    contactNumber: "09123456777",
    email: "ana.lim@example.com",
    educationLevel: "College",
    employmentStatus: "Unemployed",
    skills: ["Data Entry", "Accounting"],
    interests: ["Business", "Cooking"],
    registeredAt: "2024-01-18T14:20:00Z",
  },
  {
    id: "5",
    firstName: "Jose",
    lastName: "Garcia",
    age: 17,
    gender: "Male",
    birthdate: "2007-03-25",
    address: "Purok 1, Brgy. San Jose",
    contactNumber: "09123456700",
    email: "jose.garcia@example.com",
    educationLevel: "High School",
    employmentStatus: "Student",
    skills: ["Drawing", "Gaming"],
    interests: ["Arts", "Esports"],
    registeredAt: "2024-01-20T16:00:00Z",
  },
];
