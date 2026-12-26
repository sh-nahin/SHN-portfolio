import { Link } from "react-router-dom";
import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import { posts } from "../data.js";

export default function Blog() {
  return (
    <Section id="blog" label="07. Stories" title="Real stories, real lessons." intro="From my studies, research and volunteering, and what each one taught me.">
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p) => (
          <Spot as="article" key={p.slug} className="flex flex-col">
            <div className="aspect-[16/9] bg-base-300"><img src={p.image} alt="" loading="lazy" className="size-full object-cover" /></div>
            <div className="relative flex flex-1 flex-col p-6">
              <p className="font-mono text-xs text-base-content/60">{p.date} · {p.readTime}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-base-content/70">{p.excerpt}</p>
              <div className="mt-auto pt-5"><Link to={`/blog/${p.slug}`} className="btn btn-outline btn-sm rounded-full">Read story</Link></div>
            </div>
          </Spot>
        ))}
      </div>
    </Section>
  );
}
