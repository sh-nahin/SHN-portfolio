import { useState } from "react";
import Section from "./Section.jsx";
import { skillGroups } from "../data.js";
import { useInView } from "../hooks.js";

const all = skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, key: g.key, group: g.title })));
const tabs = [{ key: "all", label: "All" }, ...skillGroups.map((g) => ({ key: g.key, label: g.title.replace(" and Database", "").replace("Core and ", "") }))];

export default function Skills() {
  const [tab, setTab] = useState("all");
  const [ref, inView] = useInView({ threshold: 0.1 });
  const list = tab === "all" ? all : all.filter((s) => s.key === tab);
  return (
    <Section id="skills" tone="alt" label="02. My toolbox" title="Skills that build possibilities." intro="Pick a category to filter. The bars show how comfortable I am with each one.">
      <div role="tablist" aria-label="Skill categories" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              tab === t.key ? "btn-grad" : "glass hover:text-secondary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ul ref={ref} key={tab} className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${inView ? "in-view" : ""}`}>
        {list.map((s) => (
          <li key={s.name} className="glass rounded-box p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{s.name}</span>
              <span className="font-mono text-sm text-secondary">{s.level}%</span>
            </div>
            <p className="mt-0.5 text-xs text-base-content/55">{s.group}</p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-base-content/10" role="progressbar" aria-label={s.name} aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100}>
              <div className="skill-bar h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${s.level}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-base-content/55">Showing {list.length} of {all.length} skills.</p>
    </Section>
  );
}
