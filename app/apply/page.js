"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import internships from "@/lib/internships";

function SuccessModal({ onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 6000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-8 text-center">
        {/* Success Icon */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Application Submitted Successfully
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">
          You will receive an email regarding your selection process shortly.
        </p>

        <button
          onClick={onClose}
          className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function ApplyFormContent() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("internship") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    college: "",
    graduation: "",
    branch: "",
    year: "",
    location: "",
    pincode: "",
    skills: "",
    linkedin: "",
    github: "",
    internship: preselected,
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (preselected) {
      setFormData((prev) => ({ ...prev, internship: preselected }));
    }
  }, [preselected]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setShowModal(true);
        setStatus({ type: "", message: "" });
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          college: "",
          graduation: "",
          branch: "",
          year: "",
          location: "",
          pincode: "",
          skills: "",
          linkedin: "",
          github: "",
          internship: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <>
      {/* Success Modal */}
      {showModal && <SuccessModal onClose={() => setShowModal(false)} />}

      {/* Header */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Apply for an Internship
          </h1>
          <p className="text-gray-500">
            Fill out the form below to submit your application. All fields
            marked with <span className="text-red-500">*</span> are required.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Error Message */}
          {status.type === "error" && status.message && (
            <div className="mb-6 p-4 rounded-lg text-sm bg-red-50 text-red-800 border border-red-200">
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    className={inputClass}
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="email" className={labelClass}>
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Academic Details */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                Academic Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label htmlFor="college" className={labelClass}>
                    College Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="college"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="Enter your college name"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="graduation" className={labelClass}>
                    Graduation
                  </label>
                  <select
                    id="graduation"
                    name="graduation"
                    value={formData.graduation}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    <option value="B.Tech">B.Tech</option>
                    <option value="B.E">B.E</option>
                    <option value="BCA">BCA</option>
                    <option value="B.Sc">B.Sc</option>
                    <option value="MCA">MCA</option>
                    <option value="M.Tech">M.Tech</option>
                    <option value="M.Sc">M.Sc</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="branch" className={labelClass}>
                    Branch
                  </label>
                  <input
                    type="text"
                    id="branch"
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    placeholder="e.g., Computer Science"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="year" className={labelClass}>
                    Current Year
                  </label>
                  <select
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Graduated">Graduated</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="location" className={labelClass}>
                    Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="pincode" className={labelClass}>
                    Pincode
                  </label>
                  <input
                    type="text"
                    id="pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Skills & Profiles */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                Skills & Profiles
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label htmlFor="skills" className={labelClass}>
                    Skills
                  </label>
                  <input
                    type="text"
                    id="skills"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="e.g., HTML, CSS, JavaScript, Python"
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="linkedin" className={labelClass}>
                      LinkedIn Profile
                    </label>
                    <input
                      type="url"
                      id="linkedin"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="github" className={labelClass}>
                      GitHub Profile
                    </label>
                    <input
                      type="url"
                      id="github"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      placeholder="https://github.com/yourusername"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Internship Selection */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                Internship Selection
              </h2>
              <div>
                <label htmlFor="internship" className={labelClass}>
                  Preferred Internship <span className="text-red-500">*</span>
                </label>
                <select
                  id="internship"
                  name="internship"
                  value={formData.internship}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select an internship</option>
                  {internships.map((intern) => (
                    <option key={intern.id} value={intern.title}>
                      {intern.title} ({intern.duration})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className={`w-full sm:w-auto bg-primary text-white px-8 py-3 rounded-lg text-sm font-medium transition-colors ${
                  submitting
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:bg-primary-dark"
                }`}
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl mx-auto px-4 py-20 text-center text-gray-400">
          Loading form...
        </div>
      }
    >
      <ApplyFormContent />
    </Suspense>
  );
}
