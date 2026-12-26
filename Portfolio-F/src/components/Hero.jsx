import { useEffect, useState } from "react";
import { FiDownload, FiArrowDown } from "react-icons/fi";
import { PiSealCheckFill } from "react-icons/pi";
import Socials from "./Socials.jsx";
import ParticleField from "./ParticleField.jsx";
import { profile } from "../data.js";

const words = ["Full Stack Developer", "Applied ML / NLP Researcher", "Problem Solver"];

function useTyped() {
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduce) return;
    let i = 0, n = words[0].length, dir = -1, t;
    const tick = () => {
      n += dir;
      setText(words[i].slice(0, n));
      let wait = dir === 1 ? 70 : 38;
      if (dir === 1 && n === words[i].length) { dir = -1; wait = 1800; }
      else if (dir === -1 && n === 0) { dir = 1; i = (i + 1) % words.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, [reduce]);
  return text;
}

export default function Hero() {
  const typed = useTyped();
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-10 md:pb-32 md:pt-16">
      <ParticleField />
      <div className="aurora -left-24 top-10 size-96 bg-primary/40" aria-hidden="true" />
      <div className="aurora -right-24 bottom-16 size-80 bg-secondary/30" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="order-2 lg:order-1">
          <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            Open to software, data and ML roles
          </p>
          <p className="font-mono text-base text-secondary">Hi, I&apos;m</p>
          <h1 className="mt-1 text-5xl font-bold leading-[1.03] sm:text-6xl md:text-7xl">
            Safayet Hossain <span className="text-gradient">Nahin</span>
          </h1>
          <p className="mt-5 font-display text-2xl font-semibold sm:text-3xl">
            <span className="sr-only">Full Stack Developer and Applied ML / NLP Researcher</span>
            <span aria-hidden="true" className="cursor-blink">{typed}</span>
          </p>
          <p className="prose-copy mt-5 text-lg text-base-content/75">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.resume} download className="btn btn-grad btn-lg rounded-full">
              <FiDownload /> Download resume
            </a>
            <a href="#projects" className="glass btn btn-lg rounded-full border-0">
              View my work <FiArrowDown />
            </a>
          </div>
          <div className="mt-8"><Socials /></div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[15rem] sm:max-w-sm lg:order-2">
          <div className="relative">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-accent opacity-70 blur-md" aria-hidden="true" />
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-base-content/15 bg-base-300 p-1">
              <img
                src="/photo.jpg"
                alt="Portrait of Safayet Hossain Nahin in a navy suit"
                width="1152" height="1536"
                className="size-full origin-[50%_72%] scale-[1.35] rounded-[1.7rem] object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold sm:-left-6 sm:translate-x-0">
              <PiSealCheckFill className="text-secondary" size={20} /> Published in IEEE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
