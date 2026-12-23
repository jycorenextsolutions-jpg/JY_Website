import { Globe, LayoutDashboard, ShoppingCart, Smartphone, User, type LucideIcon } from "lucide-react";

export type Service = { title: string; description: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: "Personal Portfolio",
    description:
      "Personal portfolio websites that present your work, skills and story with a clean, memorable design — easy to update and built to make a strong first impression.",
    icon: User,
  },
  {
    title: "Custom Web Application",
    description:
      "Fast, secure and responsive web applications built with modern frameworks, tailored to your business processes and ready to grow with your users.",
    icon: Globe,
  },
  {
    title: "Mobile Application",
    description:
      "Cross-platform and native mobile apps for iOS and Android with intuitive interfaces, smooth performance and reliable offline behaviour.",
    icon: Smartphone,
  },
  {
    title: "Custom ERPs",
    description:
      "ERP systems built around how your business actually runs — inventory, billing, HR, sales and reports brought together in one place.",
    icon: LayoutDashboard,
  },
  {
    title: "E-commerce",
    description:
      "Online stores with smooth product browsing, secure payments and easy order management, so you can start selling and grow with confidence.",
    icon: ShoppingCart,
  },
];
