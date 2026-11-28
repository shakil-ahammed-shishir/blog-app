import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-bold tracking-tight text-white">
          My<span className="text-yellow-300">Blog</span>
        </Link>
        <nav>
          <Link
            to="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-indigo-100 transition hover:bg-white/20 hover:text-white"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
