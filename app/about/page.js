import Link from "next/link";

export const metadata = {
  title: "About Us — Nangiv Interns",
  description:
    "Learn more about Nangiv Interns, our mission, and how to get in touch with us.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            About Us
          </h1>
          <p className="text-gray-500">
            Learn more about Nangiv Interns and our mission.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Who We Are
              </h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                Nangiv Interns is a technology education and internship provider
                based in Hyderabad, India. We started in 2025 with a simple
                goal: to help students gain the practical skills they need to
                start their careers in technology.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Many students graduate from college with theoretical knowledge
                but lack hands-on experience. Our internship programs are
                designed to fill that gap. We offer structured, project-based
                training in areas like Web Development, Data Science, AI/ML,
                Cyber Security, and more.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our mission is to make quality technology training accessible
                and affordable for students across India. We believe that every
                student deserves the opportunity to learn by doing, regardless
                of their college or background. Through our programs, we aim to
                build a community of skilled, job-ready professionals.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                What We Do
              </h2>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  Conduct online internship programs in trending technology
                  domains
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  Assign real-world projects for practical learning
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  Provide mentorship from experienced industry professionals
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  Issue certificates upon successful completion
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  Offer career guidance and placement support
                </li>
              </ul>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">1000+</p>
                <p className="text-sm text-gray-500 mt-1">Students Registered</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">6</p>
                <p className="text-sm text-gray-500 mt-1">Programs Offered</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">15+</p>
                <p className="text-sm text-gray-500 mt-1">College Partners</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">4.5★</p>
                <p className="text-sm text-gray-500 mt-1">Average Rating</p>
              </div>
            </div>

            {/* Team */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Our Team
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our team consists of software developers, data scientists, and
                designers working in the industry. They bring their real-world
                experience into our training programs, ensuring that students
                learn skills that are actually used in the workplace. We also
                have a dedicated team for student support and career services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 text-sm mb-2">Email</h3>
              <p className="text-sm text-gray-600">contact@nangivinterns.in</p>
              <p className="text-sm text-gray-600">support@nangivinterns.in</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 text-sm mb-2">Phone</h3>
              <p className="text-sm text-gray-600">+91 98765 43210</p>
              <p className="text-sm text-gray-600">Mon - Fri, 10 AM - 6 PM</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="font-medium text-gray-900 text-sm mb-2">
                Address
              </h3>
              <p className="text-sm text-gray-600">
                Nangiv Interns
                <br />
                Hitech City, Hyderabad
                <br />
                Telangana 500081
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm mb-4">
              Have questions about our internship programs? We&#39;re here to
              help.
            </p>
            <Link
              href="/apply"
              className="inline-block bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              Apply for an Internship
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
