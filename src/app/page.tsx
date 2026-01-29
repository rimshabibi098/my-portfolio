import React from "react";

export default function Page() {
  return (
    <div className="scroll-smooth">

      {/* HERO / HOME */}
      <section
        id="home"
        className="min-h-screen flex items-center bg-slate-100 px-6"
      >
        <div className="max-w-5xl mx-auto md:flex items-center gap-10">
          <img
            src="/rimsha.jpeg"
            alt="Rimsha"
            className="w-32 h-32 md:w-48 md:h-48 rounded-full mx-auto"
          />
          <div className="text-center md:text-left mt-6 md:mt-0">
            <h1 className="text-4xl font-bold">Rimsha Bibi</h1>
            <p className="mt-4 text-slate-600">
              AI Developer 
            </p>
            <a
              href="#projects"
              className="inline-block mt-6 px-6 py-3 bg-slate-900 text-white rounded-lg hover:scale-105 transition"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-4">About Me</h2>
          <p className="text-slate-600 mb-6">
            I am an AI Developer passionate about building clean, modern,
            and scalable web applications.
          </p>
          <div className="flex gap-3 flex-wrap">
            {["Next.js", "TypeScript", "Tailwind", "AI", "Python"].map(skill => (
              <span
                key={skill}
                className="px-3 py-1 bg-slate-200 rounded-md text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="font-semibold">AI Portfolio</h3>
              <p className="text-sm text-slate-600 mt-2">
                Modern portfolio website using Next.js & Tailwind CSS.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs bg-slate-200 px-2 py-1 rounded">Next.js</span>
                <span className="text-xs bg-slate-200 px-2 py-1 rounded">Tailwind</span>
              </div>
            </div>

            <div className="border rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="font-semibold">AI Chatbot</h3>
              <p className="text-sm text-slate-600 mt-2">
                Intelligent chatbot powered by OpenAI APIs.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs bg-slate-200 px-2 py-1 rounded">OpenAI</span>
                <span className="text-xs bg-slate-200 px-2 py-1 rounded">Python</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-md mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Contact</h2>
          <form className="space-y-4">
            <input
              className="w-full border p-3 rounded"
              placeholder="Name"
            />
            <input
              className="w-full border p-3 rounded"
              placeholder="Email"
            />
            <textarea
              className="w-full border p-3 rounded"
              placeholder="Message"
            />
            <button className="w-full bg-slate-900 text-white py-3 rounded hover:opacity-90">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-slate-500">
        © 2026 Rimsha Bibi
      </footer>

    </div>
  );
}
