import {
  Home,
  User,
  Code2,
  Layers,
  Briefcase,
  Wrench,
  Quote,
  BookOpen,
  Mail,
  type LucideIcon,
} from "lucide-react";

export type Section = {
  id: string;
  label: string;
  icon: LucideIcon;
  group: string;
};

export const SECTIONS: Section[] = [
  { id: "hero", label: "Introduction", icon: Home, group: "Overview" },
  { id: "about", label: "About", icon: User, group: "Overview" },
  { id: "skills", label: "Tech Stack", icon: Code2, group: "Overview" },
  { id: "projects", label: "Projects", icon: Layers, group: "Work" },
  { id: "experience", label: "Experience", icon: Briefcase, group: "Work" },
  { id: "services", label: "Services", icon: Wrench, group: "Work" },
  { id: "testimonials", label: "Testimonials", icon: Quote, group: "More" },
  { id: "blog", label: "Writing", icon: BookOpen, group: "More" },
  { id: "contact", label: "Contact", icon: Mail, group: "More" },
];

export const GROUPED = SECTIONS.reduce<Record<string, Section[]>>((acc, s) => {
  (acc[s.group] ||= []).push(s);
  return acc;
}, {});
