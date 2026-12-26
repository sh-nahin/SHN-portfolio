import { FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { profile } from "../data.js";

export default function Socials({ size = "md" }) {
  const items = [
    { label: "GitHub", href: profile.github, icon: <FaGithub /> },
    { label: "LinkedIn", href: profile.linkedin, icon: <FaLinkedinIn /> },
    { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}`, icon: <FaWhatsapp /> },
    { label: "Email", href: `mailto:${profile.email}`, icon: <FiMail /> },
    { label: "Facebook", href: profile.facebook, icon: <FaFacebookF /> },
    { label: "X (Twitter)", href: profile.twitter, icon: <FaXTwitter /> },
  ].filter((i) => i.href);
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            target={i.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={i.label}
            title={i.label}
            className={`glass btn btn-circle border-0 hover:text-secondary ${size === "sm" ? "btn-sm" : ""}`}
          >
            {i.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
