import { Link } from "react-router-dom";
import { FiDownload, FiMenu } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle.jsx";
import { profile } from "../data.js";
import { useActiveSection } from "../hooks.js";

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "blog", label: "Blog" },
  { id: "video", label: "Video" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ onHome }) {
  const active = useActiveSection(onHome ? ["top", ...navLinks.map((l) => l.id)] : []);
  const close = () => document.activeElement?.blur();
  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6">
      <nav className="glass navbar mx-auto max-w-6xl rounded-full px-2 shadow-lg shadow-black/10 sm:px-4" aria-label="Main">
        <div className="navbar-start gap-1">
          <div className="dropdown xl:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Open menu">
              <FiMenu size={22} />
            </button>
            <ul tabIndex={0} className="menu dropdown-content z-10 mt-4 w-56 rounded-box border border-base-content/15 bg-base-200 p-2 shadow-xl">
              {navLinks.map((l) => (
                <li key={l.id}><Link to={`/#${l.id}`} onClick={close}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <Link to="/" className="flex items-center gap-2 px-2 font-display text-lg font-bold" aria-label="Home">
            <span className="btn-grad grid size-8 place-items-center rounded-lg text-sm">SN</span>
            <span className="hidden sm:inline">Nahin</span>
          </Link>
        </div>
        <ul className="navbar-center menu menu-horizontal hidden gap-0.5 px-1 xl:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <Link to={`/#${l.id}`} className={`rounded-full ${active === l.id ? "bg-primary/15 font-semibold text-primary" : "text-base-content/75"}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="navbar-end gap-1">
          <ThemeToggle />
          <a href={profile.resume} download className="btn btn-ghost btn-circle sm:hidden" aria-label="Download resume"><FiDownload /></a>
          <a href={profile.resume} download className="btn btn-outline btn-sm hidden rounded-full sm:inline-flex"><FiDownload /> Resume</a>
          <Link to="/#contact" className="btn btn-grad btn-sm hidden rounded-full 2xl:inline-flex">Let&apos;s connect</Link>
        </div>
      </nav>
    </header>
  );
}
