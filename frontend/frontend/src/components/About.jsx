export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-700 to-red-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">About Skill Donation</h1>
        <p className="mt-4 text-lg max-w-3xl mx-auto text-gray-100">
          A youth-led initiative to unite skills, passion, and determination for a stronger Nepal.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To mobilize the youth of Nepal in times of crisis and beyond by
            creating a platform where everyone can contribute their unique
            skills—be it education, technology, healthcare, or community
            service—for rebuilding and strengthening our nation.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            A united Nepal where every young person feels empowered to
            contribute their expertise and passion, fostering resilience,
            innovation, and sustainable development for generations to come.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-blue-600 mb-3">Unity</h3>
              <p className="text-gray-600">
                We believe in the collective power of Nepal’s youth, standing
                together regardless of background.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-red-600 mb-3">Service</h3>
              <p className="text-gray-600">
                Every skill—big or small—can make a difference when shared for
                the greater good of the nation.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-green-600 mb-3">Resilience</h3>
              <p className="text-gray-600">
                Even in crisis, we rise stronger together, creating sustainable
                impact through skill-sharing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Movement</h2>
        <p className="mb-6 text-lg max-w-2xl mx-auto text-gray-100">
          Be part of a youth-driven platform that transforms skills into action
          and action into change. Nepal needs you today more than ever.
        </p>
        <a
          href="/donate"
          className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Contribute Your Skill
        </a>
      </section>
    </div>
  );
}
