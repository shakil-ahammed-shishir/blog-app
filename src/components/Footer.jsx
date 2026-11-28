export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm sm:flex-row sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} MyBlog. All rights reserved.</p>
        <p className="text-slate-400">Built with React, Vite &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
