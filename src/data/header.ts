type NavItem = {
  label: string;
  href: string;
};

export const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#toolkit", label: "My Toolkit" },
  { href: "#contact", label: "Contact" },
] satisfies NavItem[];

type ExternalLink = {
  label: string;
  href: string;
  icon: string;
};

export const externalLinks = [
  {
    label: "GitHub",
    href: "https://github.com/svsxn",
    icon: "/icons/header/github.svg",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01be7180edb702ec01",
    icon: "/icons/header/upwork.svg",
  },
] satisfies ExternalLink[];
