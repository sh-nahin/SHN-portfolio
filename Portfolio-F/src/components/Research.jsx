import { FiExternalLink } from "react-icons/fi";
import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import { research } from "../data.js";

export default function Research() {
  const [first, ...rest] = research.papers;
  return (
    <Section id="research" tone="alt" label="06. My edge" title="Research and publications." intro="Alongside web development, I do applied machine learning research. This is the part of my work that most portfolios do not have.">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Spot as="article" className="flex flex-col justify-between border-primary/50 p-7">
          <div className="relative">
            <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-medium text-success">Published in {first.venue}, {first.date}</span>
            <h3 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">{first.title}</h3>
          </div>
          <a href={first.link} target="_blank" rel="noreferrer" className="btn btn-grad relative mt-8 w-fit rounded-full">
            Read the paper <FiExternalLink />
          </a>
        </Spot>
        <div className="space-y-4">
          {rest.map((p) => (
            <Spot as="article" key={p.title} className="p-5">
              <span className="rounded-full border border-warning/50 px-2.5 py-0.5 text-xs text-warning">{p.status}</span>
              <h3 className="relative mt-2 text-base font-semibold leading-snug">{p.title}</h3>
            </Spot>
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="font-semibold">Research interests:</span>
        {research.interests.map((i) => (
          <span key={i} className="glass rounded-full px-4 py-1.5 text-sm">{i}</span>
        ))}
      </div>
    </Section>
  );
}
