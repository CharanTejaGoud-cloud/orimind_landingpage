export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 mt-16 text-center">
      <h2 className="text-4xl font-semibold mb-6">Get in Touch</h2>
      <p className="text-gray-300 mb-10">
        Want to collaborate, invest, or just say hi? Reach out to the OriMind team.
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 bg-gray-900 border border-gray-800 rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 bg-gray-900 border border-gray-800 rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 bg-gray-900 border border-gray-800 rounded-lg h-32"
        ></textarea>
        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl hover:opacity-90 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
