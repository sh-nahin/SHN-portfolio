import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import { experience } from "../data.js";

export default function Experience() {
  return (
    <Section id="experience" tone="alt" label="04. Professional journey" title="Where I have worked." intro="Professional work first, then the club and volunteering that shaped how I work with people.">
      <ol className="grid gap-5 md:grid-cols-2">
        {experience.map((x, i) => (
          <Spot as="li" key={x.role + x.org} className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="text-gradient font-display text-5xl font-bold leading-none">{String(i + 1).padStart(2, "0")}</span>
              <span className="rounded-full border border-base-content/15 px-3 py-1 font-mono text-xs text-base-content/70">{x.period}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold">{x.role}</h3>
            <p className="font-medium text-secondary">{x.org}</p>
            <ul className="mt-4 space-y-2 text-sm text-base-content/75">
              {x.points.map((p) => (
                <li key={p} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{p}</li>
              ))}
            </ul>
          </Spot>
        ))}
      </ol>
    </Section>
  );
}
