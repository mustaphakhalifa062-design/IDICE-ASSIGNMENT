import type { Role } from "@/lib/roles";

export type NavigationItem = { label: string; icon: string };
export type RoleConfig = {
  label: string;
  welcome: string;
  description: string;
  navigation: NavigationItem[];
};

export const roleConfig: Record<Role, RoleConfig> = {
  admin: {
    label: "Administrator",
    welcome: "Welcome to your school overview",
    description: "Manage your school community from one place.",
    navigation: ["Students", "Classes", "Attendance", "Grades", "Fees", "Announcements"].map((label) => ({ label, icon: "•" })),
  },
  teacher: {
    label: "Teacher",
    welcome: "Welcome to your teaching workspace",
    description: "Your classes and teaching tools, all together.",
    navigation: ["My Classes", "Attendance", "Grades", "Announcements"].map((label) => ({ label, icon: "•" })),
  },
  student: {
    label: "Student",
    welcome: "Welcome to your student portal",
    description: "Keep up with classes, grades, and school news.",
    navigation: ["My Classes", "Attendance", "Grades", "Fees", "Announcements"].map((label) => ({ label, icon: "•" })),
  },
  parent: {
    label: "Parent / Guardian",
    welcome: "Welcome to your family portal",
    description: "Stay connected with your child's school progress.",
    navigation: ["My Children", "Attendance", "Grades", "Fees", "Announcements"].map((label) => ({ label, icon: "•" })),
  },
};
