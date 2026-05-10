import Link from "next/link";
import internships from "@/lib/internships";
import {
  Code2,
  Database,
  BrainCircuit,
  PenTool,
  ShieldCheck,
  Briefcase,
  Clock,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Internships — Nangiv Interns",
  description:
    "Browse available 4-week internship programs in Web Development, Python, Data Science, AI/ML, UI/UX Design, and Cyber Security.",
};

const getInternshipIcon = (title) => {
  if (title.includes("Web")) return <Code2 className="w-6 h-6 text-primary" />;
  if (title.includes("Python")) return <Code2 className="w-6 h-6 text-primary" />;
  if (title.includes("Data")) return <Database className="w-6 h-6 text-primary" />;
  if (title.includes("AI") || title.includes("Machine")) return <BrainCircuit className="w-6 h-6 text-primary" />;
  if (title.includes("UI")) return <PenTool className="w-6 h-6 text-primary" />;
  if (title.includes("Cyber")) return <ShieldCheck className="w-6 h-6 text-primary" />;
  return <Briefcase className="w-6 h-6 text-primary" />;
};

export default function InternshipsPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-gray-50/50 border-b border-gray-100 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
              Internship Programs 2026
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Explore our intensive 4-week remote internship programs. Build real-world projects, learn modern technologies, and prepare yourself for the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Internship Cards */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internships.map((intern) => (
              <div
                key={intern.id}
                className="group flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      {getInternshipIcon(intern.title)}
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-600 text-xs font-semibold px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5" />
                      {intern.duration}
                    </span>
                  </div>
                  
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {intern.category}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors tracking-tight">
                    {intern.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                    {intern.shortDescription}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {intern.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-gray-600 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {intern.technologies.length > 3 && (
                      <span className="text-xs font-medium text-gray-500 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md">
                        +{intern.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="pt-6 border-t border-gray-100 mt-auto flex items-center justify-between gap-4">
                    <Link
                      href={`/internships/${intern.id}`}
                      className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/apply?internship=${encodeURIComponent(intern.title)}`}
                      className="inline-flex items-center gap-1.5 bg-primary text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors shadow-sm"
                    >
                      Apply Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">
            Not sure which path to choose?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Our career advisors can help you select the program that best matches your current skills and future career goals.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-base font-medium text-gray-700 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
          >
            Contact Advisors
          </Link>
        </div>
      </section>
    </div>
  );
}
