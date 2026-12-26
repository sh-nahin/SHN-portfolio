import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import { about, interests, quote, stats } from "../data.js";

const facts = [
  ["Degree", "BSc in CSE, Daffodil International University"],
  ["Focus", "Full-stack web, applied ML and NLP"],
  ["Now", "Strategy & Operations Associate, GC ServiceX"],
  ["Languages", "Bangla, English"],
];

export default function About() {
  return (
    <Section id="about" label="01. About me" title="More than just a developer.">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <Spot className="p-6">
            <p className="font-display text-xl leading-snug">&ldquo;{quote}&rdquo;</p>
            <p className="mt-3 text-sm text-secondary">Safayet</p>
          </Spot>
          <Spot className="p-6">
            <h3 className="text-lg font-semibold">Quick facts</h3>
            <dl className="mt-3 divide-y divide-base-content/10 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6rem_1fr] gap-3 py-3">
                  <dt className="text-base-content/55">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Spot>
        </div>
        <div className="space-y-7">
          <div>
            <h3 className="text-xl font-semibold">My programming journey</h3>
            <p className="prose-copy mt-2 text-base-content/80">{about.journey}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">The work I enjoy</h3>
            <p className="prose-copy mt-2 text-base-content/80">{about.work}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Outside programming</h3>
            <p className="prose-copy mt-2 text-base-content/80">{about.outside}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.hobbies.map((h) => (
                <li key={h} className="glass rounded-full px-4 py-1.5 text-sm">{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">A bit about me</h3>
            <p className="prose-copy mt-2 text-base-content/80">{about.personality}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Areas I work in</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li key={i} className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary">{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Spot as="li" key={s.label} className="p-5 text-center">
            <p className="text-gradient font-display text-4xl font-bold">{s.value}</p>
            <p className="mt-1 text-sm text-base-content/65">{s.label}</p>
          </Spot>
        ))}
      </ul>
    </Section>
  );
}
