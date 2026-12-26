import { Link, Navigate, useParams } from "react-router-dom";
import { FaGithub } from "react-icons/fa6";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import { projects } from "../data.js";

function LinkButton({ href, children, primary }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={`btn rounded-full ${primary ? "btn-grad" : "btn-outline"}`}>
      {children}
    </a>
  ) : (
    <button className="btn btn-disabled rounded-full" disabled title="Link coming soon">{children} (coming soon)</button>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <Navigate to="/" replace />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
      <Link to="/#projects" className="btn btn-ghost btn-sm mb-6 -ml-3"><FiArrowLeft /> All projects</Link>
      <p className="font-mono text-sm text-secondary">{p.type}</p>
      <h1 className="mt-1 text-4xl font-bold sm:text-5xl">{p.title}</h1>
      <p className="mt-3 text-xl text-base-content/70">{p.tagline}</p>
      <img src={p.image} alt={`${p.title} project preview`} className="mt-8 aspect-[16/10] w-full rounded-box border border-base-content/10 object-cover" />

      <div className="mt-8 flex flex-wrap gap-3">
        <LinkButton href={p.live} primary><FiExternalLink /> Live project</LinkButton>
        <LinkButton href={p.github}><FaGithub /> GitHub repository</LinkButton>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Main technology stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary">{s}</li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">About the project</h2>
        <p className="prose-copy mt-3 text-base-content/80">{p.description}</p>
      </section>
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="glass rounded-box p-6">
          <h2 className="text-2xl font-bold">Challenges I faced</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base-content/80">
            {p.challenges.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
        <div className="glass rounded-box p-6">
          <h2 className="text-2xl font-bold">Future plans</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base-content/80">
            {p.future.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <div className="mt-14 flex items-center justify-between border-t border-base-300 pt-6">
        <Link to="/#projects" className="link link-hover">Back to projects</Link>
        <Link to={`/projects/${next.slug}`} className="btn btn-outline btn-sm rounded-full">Next: {next.title}</Link>
      </div>
    </article>
  );
}
