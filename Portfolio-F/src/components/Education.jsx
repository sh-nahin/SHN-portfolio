import { PiCertificate, PiGraduationCap } from "react-icons/pi";
import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import { certificates, education } from "../data.js";

export default function Education() {
  const items = [
    ...education.map((e) => ({ ...e, icon: <PiGraduationCap size={28} /> })),
    ...certificates.map((c) => ({ ...c, icon: <PiCertificate size={28} /> })),
  ];
  return (
    <Section id="education" label="03. Learning milestones" title="Education and certificates." intro="Where I studied, and the certificate I earned along the way.">
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((e) => (
          <Spot as="li" key={e.title} className="p-6">
            <span className="btn-grad grid size-12 place-items-center rounded-2xl">{e.icon}</span>
            <h3 className="mt-5 text-xl font-semibold leading-snug">{e.title}</h3>
            <p className="mt-1 text-base-content/75">{e.place}</p>
            <p className="mt-4 inline-block rounded-full border border-secondary/40 bg-secondary/10 px-3 py-1 font-mono text-sm text-secondary">{e.result}</p>
            {e.note && <p className="mt-3 text-sm text-base-content/70">{e.note}</p>}
          </Spot>
        ))}
      </ul>
    </Section>
  );
}
