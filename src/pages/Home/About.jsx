import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-fadeIn">
            Welcome to <span className="text-yellow-300">YatraVerse</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Your AI-powered travel companion to explore India’s wonders,
            discover hidden gems, and create unforgettable journeys.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <h2 className="text-3xl font-bold text-indigo-600 mb-4">__Our Mission__</h2>
            <p className="text-gray-600 leading-relaxed">
              At <span className="font-semibold">YatraVerse</span>, our mission
              is to blend <span className="text-indigo-500">technology</span>{" "}
              with <span className="text-indigo-500">culture</span> – helping
              travelers discover authentic experiences, support local economies,
              and enjoy smarter, safer, and more sustainable travel.
            </p>
          </div>
          <div className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <h2 className="text-3xl font-bold text-indigo-600 mb-4">__Our Vision__</h2>
            <p className="text-gray-600 leading-relaxed">
              We envision a future where journeys aren’t just about places, but
              about <span className="font-semibold">connections</span> – with
              communities, heritage, and nature. With{" "}
              <span className="font-semibold">AI-driven insights</span> and{" "}
              <span className="font-semibold">gamified rewards</span>,
              YatraVerse transforms how India is experienced.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-indigo-50 py-16 px-6">
        <h2 className="text-4xl font-bold text-center text-indigo-700 mb-12">
          Why Choose YatraVerse?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: "🤖", title: "AI Assistant", desc: "Smart trip planning & insights." },
            { icon: "🗺️", title: "Interactive Map", desc: "Explore India’s hidden gems." },
            { icon: "🧑‍🤝‍🧑", title: "Travel Buddy", desc: "Find companions & share journeys." },
            { icon: "🎭", title: "Festival Finder", desc: "Discover cultural celebrations." },
            { icon: "🎮", title: "Gamified Rewards", desc: "Earn badges & achievements." },
            { icon: "🔒", title: "Live Security", desc: "Weather & safety updates." },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 text-center"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Note */}
      <section className="py-20 px-6 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <h3 className="text-3xl font-semibold mb-4">
          Join the <span className="text-yellow-300">YatraVerse</span> Community ✨
        </h3>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed">
          Let’s explore India together – one journey at a time. Preserve culture,
          embrace adventure, and unlock the magic of travel with YatraVerse.
        </p>
      </section>
    </div>
  );
}
