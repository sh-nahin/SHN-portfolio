import { Link } from "react-router-dom";
import Socials from "./Socials.jsx";
import { navLinks } from "./Navbar.jsx";
import { profile } from "../data.js";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-base-content/10 bg-base-200/60">
      <div className="aurora left-1/2 top-0 size-80 -translate-x-1/2 bg-primary/30" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl  py-16 sm:px-8">
        <div className=" grid   pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="btn-grad grid size-8 place-items-center rounded-lg text-sm">SN</span> Safayet Hossain Nahin
            </p>
            <p className="mt-3 max-w-sm text-sm text-base-content/65">Full-stack web development and applied ML. Building ideas into reality through code and curiosity.</p>
            <div className="mt-4"><Socials size="sm" /></div>
          </div>
          <nav aria-label="Quick links">
            <h3 className="font-semibold">Quick links</h3>
            <ul className="mt-3 space-y-2 text-sm text-base-content/70">
              {navLinks.slice(0, 5).map((l) => (
                <li key={l.id}><Link to={`/#${l.id}`} className="hover:text-secondary">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="font-semibold">Other places</h3>
            <ul className="mt-3 space-y-2 text-sm text-base-content/70">
              <li><a className="hover:text-secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a className="hover:text-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a className="hover:text-secondary" href={profile.resume} download>Resume (PDF)</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-base-content/50">© {new Date().getFullYear()} Safayet Hossain Nahin.</p>
      </div>
    </footer>
  );
}
