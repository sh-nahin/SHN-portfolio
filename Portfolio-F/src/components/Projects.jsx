import { useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import { projects } from "../data.js";

const tabs = [
  { key: "all", label: "All projects" },
  { key: "web", label: "Web apps" },
  { key: "ai", label: "AI / ML" },
];

function Tags({ p }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {p.stack.slice(0, 4).map((s) => (
        <li key={s} className="rounded-full bg-primary/12 px-2.5 py-0.5 text-xs text-primary" style={{ background: "color-mix(in oklab, var(--color-primary) 14%, transparent)" }}>{s}</li>
      ))}
    </ul>
  );
}

function Actions({ p }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
      <Link to={`/projects/${p.slug}`} className="btn btn-grad btn-sm rounded-full">View details <FiArrowUpRight /></Link>
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm btn-circle" aria-label={`${p.title} on GitHub`}><FaGithub size={18} /></a>
      )}
    </div>
  );
}

export default function Projects() {
  const [tab, setTab] = useState("all");
  const list = tab === "all" ? projects : projects.filter((p) => p.category.includes(tab));
  const featured = list.find((p) => p.featured);
  const rest = list.filter((p) => p !== featured);
  return (
    <Section id="projects" label="05. What I have built" title="Projects that solve real problems." intro="Open any project for its stack, challenges and what I would improve next.">
      <div role="tablist" aria-label="Project filter" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${tab === t.key ? "btn-grad" : "glass hover:text-secondary"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {featured && (
        <Spot as="article" className="mb-6 grid overflow-hidden md:grid-cols-2">
          <div className="relative aspect-[16/10] bg-base-300 md:aspect-auto">
            <img src={featured.image} alt={`${featured.title} project preview`} className="size-full object-cover" />
            <span className="btn-grad absolute left-4 top-4 rounded-full px-3 py-1 text-xs">Featured</span>
          </div>
          <div className="relative flex flex-col p-6 sm:p-8">
            <p className="font-mono text-sm text-secondary">{featured.type}</p>
            <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{featured.title}</h3>
            <p className="mt-3 text-base-content/75">{featured.tagline} {featured.description.split(". ")[0]}.</p>
            <div className="mt-4"><Tags p={featured} /></div>
            <Actions p={featured} />
          </div>
        </Spot>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Spot as="article" key={p.slug} className="flex flex-col">
            <div className="aspect-[16/10] overflow-hidden bg-base-300">
              <img src={p.image} alt={`${p.title} project preview`} loading="lazy" className="size-full object-cover" />
            </div>
            <div className="relative flex flex-1 flex-col p-6">
              <p className="font-mono text-xs text-secondary">{p.type}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-base-content/70">{p.tagline}</p>
              <div className="mt-4"><Tags p={p} /></div>
              <Actions p={p} />
            </div>
          </Spot>
        ))}
      </div>
    </Section>
  );
}
