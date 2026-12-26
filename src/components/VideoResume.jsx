import Section from "./Section.jsx";
import { videoResume } from "../data.js";

function toEmbed(url) {
  if (!url) return "";
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/embed/")) return url;
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
    if (u.hostname.includes("drive.google.com")) {
      const m = u.pathname.match(/\/file\/d\/([^/]+)/);
      if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
    }
  } catch { }
  return url;
}

export default function VideoResume() {
  const src = toEmbed(videoResume.url);
  return (
    <Section id="video" tone="alt" label="08. In my own words" title="Video resume." intro="A two-minute introduction in my own voice.">
      <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="aspect-video w-full overflow-hidden glass rounded-box">
          {src ? (
            <iframe
              src={src}
              title="Video resume of Safayet Hossain Nahin"
              className="size-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <div className="grid size-full place-items-center p-6 text-center text-base-content/70">
              {/* To publish the video, paste its link into videoResume.url in src/data.js */}
              <p className="text-lg font-medium">

                {videoResume.url ? (
                  <a
                    href={videoResume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block w-full overflow-hidden rounded-box"
                    aria-label="Watch my video resume"
                  >
                    <img
                      src="/public/resume.png"
                      alt="My illustrated video resume"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all">
                      <span className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-primary shadow-lg transition-transform group-hover:scale-110">
                        See here ↗
                      </span>
                    </div>
                  </a>
                ) : (
                  <div className="grid size-full place-items-center p-6 text-center text-base-content/70">
                    <p className="text-lg font-medium">
                      Video resume coming soon.
                    </p>
                  </div>
                )}

              </p>
            </div>
          )}
        </div>
        <div>
          <h3 className="text-xl font-semibold">What the video covers</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-base-content/80">
            {videoResume.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
