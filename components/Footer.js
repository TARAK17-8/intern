import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">NI</span>
              </div>
              <span className="text-lg font-semibold text-white">
                Nangiv Interns
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Helping students bridge the gap between academics and industry
              through practical internship programs since 2025.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/internships"
                  className="text-sm hover:text-white transition-colors"
                >
                  Internships
                </Link>
              </li>
              <li>
                <Link
                  href="/apply"
                  className="text-sm hover:text-white transition-colors"
                >
                  Apply Now
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Contact Us
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Email: contact@nangivinterns.in</li>
              <li>Phone: +91 98765 43210</li>
              <li>Location: Hyderabad, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          <p>
            &copy; 2025 Nangiv Interns. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
