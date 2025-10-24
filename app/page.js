import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-24 mt-16">
      <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500 text-transparent bg-clip-text">
        You Imagine. It’s Done.
      </h1>
      <p className="mt-6 max-w-2xl text-gray-300">
        OriMind is on a mission to create the world’s first{" "}
        <span className="font-semibold text-white">End-to-End AI Execution Ecosystem</span> — where your imagination transforms into action, instantly.
      </p>

      <div className="mt-10 flex gap-4">
        <Link
          href="/about"
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl hover:opacity-90 transition"
        >
          Learn More
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 border border-purple-400 rounded-2xl hover:bg-purple-600/20 transition"
        >
          Contact
        </Link>
      </div>
    </section>
  );
}
