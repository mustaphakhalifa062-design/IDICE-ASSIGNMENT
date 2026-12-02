import type { Role } from "@/lib/roles";

export type NavigationItem = {
  label: string;
  icon: string;
};

export type RoleConfig = {
  label: string;
  welcome: string;
  description: string;
  navigation: NavigationItem[];
};

const sharedIcons: Record<string, string> = {
  Students: "♧",
  Classes: "▦",
  Attendance: "✓",
  Grades: "▤",
  Fees: "$",
  Announcements: "◉",
  "My Classes": "▦",
  "My Children": "♧",
};

function items(labels: string[]): NavigationItem[] {
  return labels.map((label) => ({ label, icon: sharedIcons[label] ?? "•" }));
}

export const roleConfig: Record<Role, RoleConfig> = {
  admin: {
    label: "Administrator",
    welcome: "Welcome to your school overview",
    description: "Manage your school community from one place.",
    navigation: items(["Students", "Classes", "Attendance", "Grades", "Fees", "Announcements"]),
  },
  teacher: {
    label: "Teacher",
    welcome: "Welcome to your teaching workspace",
    description: "Your classes and day-to-day teaching tools, all together.",
    navigation: items(["My Classes", "Attendance", "Grades", "Announcements"]),
  },
  student: {
    label: "Student",
    welcome: "Welcome to your student portal",
    description: "Keep up with classes, grades, and school news.",
    navigation: items(["My Classes", "Attendance", "Grades", "Fees", "Announcements"]),
  },
  parent: {
    label: "Parent / Guardian",
    welcome: "Welcome to your family portal",
    description: "Stay connected with your child's school progress.",
    navigation: items(["My Children", "Attendance", "Grades", "Fees", "Announcements"]),
  },
};
