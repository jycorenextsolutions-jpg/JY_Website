import { Cloud, Code, Globe, PenTool, Server, Smartphone, type LucideIcon } from "lucide-react";

export type Service = { title: string; description: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: "Web Application Development",
    description:
      "Fast, secure and responsive web applications built with modern frameworks, tailored to your business processes and ready to grow with your users.",
    icon: Globe,
  },
  {
    title: "Mobile Application Development",
    description:
      "Cross-platform and native mobile apps for iOS and Android with intuitive interfaces, smooth performance and reliable offline behaviour.",
    icon: Smartphone,
  },
  {
    title: "Backend & API Development",
    description:
      "Robust server-side systems and well-documented APIs that connect your applications, integrate third-party services and keep your data consistent.",
    icon: Server,
  },
  {
    title: "UI/UX Design",
    description:
      "User-centred interface design, from wireframes and prototypes to polished visual systems that make your product clear and enjoyable to use.",
    icon: PenTool,
  },
  {
    title: "Custom Software Development",
    description:
      "Bespoke software designed around your exact requirements — automating workflows, replacing spreadsheets and solving problems off-the-shelf tools can't.",
    icon: Code,
  },
  {
    title: "Cloud & Deployment Solutions",
    description:
      "Cloud infrastructure, CI/CD pipelines and deployment setups that keep your applications available, secure and easy to maintain.",
    icon: Cloud,
  },
];
