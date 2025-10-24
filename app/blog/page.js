export default function Blog() {
  const posts = [
    { title: "The Future of Autonomous AI Agents", date: "Oct 2025" },
    { title: "Building the AI Life Platform", date: "Sept 2025" },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-24 mt-16">
      <h2 className="text-4xl font-semibold text-center mb-10">Blogs</h2>
      <div className="grid gap-6">
        {posts.map((post, i) => (
          <div
            key={i}
            className="p-6 bg-gray-900/40 border border-gray-800 rounded-xl hover:border-purple-500 transition"
          >
            <h3 className="text-2xl font-medium mb-2">{post.title}</h3>
            <p className="text-gray-500 text-sm">{post.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
