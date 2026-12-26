export default function Section({ id, label, title, intro, tone = "base", children }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${tone === "alt" ? "bg-base-200/40" : ""}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl md:mb-14">
          {label && <p className="section-label">{`// ${label}`}</p>}
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-base-content/70">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
