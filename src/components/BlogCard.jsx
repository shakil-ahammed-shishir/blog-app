import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-500" />
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-500">
          Post #{post.id}
        </span>
        <h2 className="mb-2 line-clamp-2 text-lg font-bold capitalize text-slate-900">
          {post.title}
        </h2>
        <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {post.body}
        </p>
        <Link
          to={`/blog/${post.id}`}
          className="inline-block self-start rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
