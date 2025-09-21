import { Link } from "react-router-dom";
import { FaHandsHelping, FaUsers, FaLightbulb } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-700 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center">
          {/* Left Content */}
          <div className="flex-1 space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Together for a <span className="text-yellow-300">Stronger Nepal</span> 🇳🇵
            </h1>
            <p className="text-lg md:text-xl text-gray-100">
              In times of crisis, our nation needs unity. Join thousands of youth contributing their skills to rebuild, support, and empower Nepal.
            </p>
            <p className="text-lg md:text-xl text-gray-100">
              <p className="text-lg md:text-xl text-gray-100">
              जननी जन्मभूमिश्च स्वर्गादपि गरीयसी 
            </p>
            </p>
            <div className="space-x-4 mt-6">
              <Link
                to="/donate"
                className="inline-block bg-yellow-300 text-gray-900 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-400 transition"
              >
                Contribute Your Skill
              </Link>
              <Link
                to="/about"
                className="inline-block bg-transparent border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-red-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Image */}

 {/*        <div className="flex-1 mt-12 md:mt-0 flex justify-center">
            <img
              src="https://cdn.pixabay.com/photo/2016/11/19/11/11/volunteers-1837340_960_720.jpg"
              alt="Youth volunteering"
              className="rounded-3xl shadow-2xl w-full max-w-lg transform hover:scale-105 transition"
            />
          </div> */}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <FaHandsHelping className="text-blue-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-3">Share Your Skills</h3>
          <p className="text-gray-600">
            Whether coding, teaching, art, or logistics — every skill counts in rebuilding our communities.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <FaLightbulb className="text-red-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-3">Support the Nation</h3>
          <p className="text-gray-600">
            Contribute to projects that directly help those affected and build a stronger Nepal for tomorrow.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <FaUsers className="text-green-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-3">Unite the Youth</h3>
          <p className="text-gray-600">
            Stand together with other passionate youth across Nepal, working for change and hope.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-700 to-red-600 text-white py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Your Skill is <span className="text-yellow-300">Your Contribution</span>
        </h2>
        <p className="mb-8 text-lg text-gray-100 max-w-xl mx-auto">
          Be a part of Nepal’s movement towards unity and resilience. Sign up today and start making an impact!
        </p>
        <Link
          to="/donate"
          className="bg-yellow-300 text-gray-900 px-10 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 transition"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
}
