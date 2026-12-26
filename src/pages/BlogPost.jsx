import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { posts } from "../data.js";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/" replace />;
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-16">
      <Link to="/#blog" className="btn btn-ghost btn-sm mb-6 -ml-3"><FiArrowLeft /> All stories</Link>
      <p className="text-sm text-base-content/60">{post.date} · {post.readTime}</p>
      <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
      <img src={post.image} alt="" className="mt-8 aspect-[16/9] w-full rounded-box object-cover" />
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-base-content/85">
        {post.body.map((para, i) => <p key={i}>{para}</p>)}
      </div>
    </article>
  );
}
