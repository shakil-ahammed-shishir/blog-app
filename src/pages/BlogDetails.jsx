import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import Loading from "../components/Loading.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function BlogDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPost = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}`);
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      const data = await res.json();
      setPost(data);
    } catch (err) {
      setError(err.message || "Failed to load the post.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-6 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        &larr; Back to all posts
      </Link>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={fetchPost} />}

      {post && !loading && !error && (
        <article className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-700">
              Post ID: {post.id}
            </span>
            <span className="rounded-full bg-purple-100 px-3 py-1 text-purple-700">
              User ID: {post.userId}
            </span>
          </div>
          <h1 className="mb-6 text-3xl font-extrabold capitalize leading-tight text-slate-900">
            {post.title}
          </h1>
          <p className="whitespace-pre-line text-lg leading-relaxed text-slate-700">
            {post.body}
          </p>
        </article>
      )}
    </div>
  );
}
