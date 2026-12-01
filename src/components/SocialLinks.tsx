import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { profileData } from "@/constants";

interface SocialItem {
  title: string;
  icon: LucideIcon;
  link: string;
}

const socialData: SocialItem[] = [
  {
    title: "Youtube",
    icon: Youtube,
    link: "https://www.youtube.com/@gwarafat4276",
  },
  {
    title: "Github",
    icon: Github,
    link: profileData.githubUrl,
  },
  {
    title: "Linkedin",
    icon: Linkedin,
    link: profileData.linkedinUrl,
  },
  {
    title: "Facebook",
    icon: Facebook,
    link: "https://www.facebook.com/easin.arafat.792602",
  },
  {
    title: "Instagram",
    icon: Instagram,
    link: "https://www.instagram.com/moham_mad_arafat_",
  },
];

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-3">
      {socialData.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.title}
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text-sec)",
              background: "rgba(255, 255, 255, 0.05)",
            }}
            className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border 
                       transition-all duration-300 hover:-translate-y-1 
                       hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] 
                       hover:shadow-[var(--color-glow)]"
          >
            <span
              style={{ background: "var(--color-primary)", opacity: 0.15 }}
              className="absolute inset-0 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100"
            />

            <Icon className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </Link>
        );
      })}
    </div>
  );
};

export default SocialLinks;
