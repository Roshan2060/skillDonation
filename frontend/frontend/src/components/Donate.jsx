import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api";
export default function Donate() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skill: "",
    availability: "",
    message: "",
  });


  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
   const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Skill Donation Submitted:", formData);
    alert("Thank you for contributing your skill to Nepal’s future!");
    setFormData({
      name: "",
      email: "",
      skill: "",
      availability: "",
      message: "",
    });
    // lets implement the api here 
    try{
      setLoading(true)
      setError("")
      // caling the backend api
      const response = await API.post("doner/",{
        donerName:formData.name,
        email:formData.email,
        skill:formData.skill,
        availability:formData.availability,
        message:formData.message,
     });
      console.log("Doner's details submitted  successfully:", response.data);
      alert("Details submitted successfully!");
      navigate("/");
    }
    catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-700">
          Contribute Your Skill
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Every skill matters. Whether it’s teaching, technology, healthcare, or
          community service—your contribution can help rebuild and strengthen
          Nepal.
        </p>
      </section>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
      >
        {/* Name */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Skill */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Skill You Want to Donate
          </label>
          <input
            type="text"
            name="skill"
            value={formData.skill}
            onChange={handleChange}
            required
            placeholder="E.g., Web Development, Teaching, First Aid"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Availability */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Availability
          </label>
          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select your availability</option>
            <option value="Weekdays">Weekdays</option>
            <option value="Weekends">Weekends</option>
            <option value="Part-time">Part-time</option>
            <option value="Full-time">Full-time</option>
          </select>
        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Short Message (Optional)
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us why you want to contribute..."
            rows="4"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
        >
          Submit Contribution
        </button>
      </form>
    </div>
  );
}
