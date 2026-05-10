import Link from "next/link";
import { notFound } from "next/navigation";
import internships from "@/lib/internships";
import { ArrowLeft, Clock, Code2, Database, BrainCircuit, PenTool, ShieldCheck, Briefcase, CheckCircle2 } from "lucide-react";

export async function generateStaticParams() {
  return internships.map((intern) => ({
    id: intern.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const intern = internships.find((i) => i.id === id);
  if (!intern) return { title: "Not Found" };
  return {
    title: `${intern.title} Internship — Nangiv Interns`,
    description: intern.shortDescription,
  };
}

const getInternshipIcon = (title) => {
  if (title.includes("Web")) return <Code2 className="w-8 h-8 text-primary" />;
  if (title.includes("Python")) return <Code2 className="w-8 h-8 text-primary" />;
  if (title.includes("Data")) return <Database className="w-8 h-8 text-primary" />;
  if (title.includes("AI") || title.includes("Machine")) return <BrainCircuit className="w-8 h-8 text-primary" />;
  if (title.includes("UI")) return <PenTool className="w-8 h-8 text-primary" />;
  if (title.includes("Cyber")) return <ShieldCheck className="w-8 h-8 text-primary" />;
  return <Briefcase className="w-8 h-8 text-primary" />;
};

export default async function InternshipDetailPage({ params }) {
  const { id } = await params;
  const intern = internships.find((i) => i.id === id);

  if (!intern) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gray-50/50 border-b border-gray-100 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href="/internships"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Programs
          </Link>

          <div className="flex items-start gap-6">
            <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-primary/10 items-center justify-center flex-shrink-0">
              {getInternshipIcon(intern.title)}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  {intern.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                  <Clock className="w-4 h-4" />
                  {intern.duration}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                {intern.title} Internship
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                {intern.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">
                  Program Overview
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {intern.overview}
                </p>
              </div>

              {/* What You Will Learn */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">
                  What You Will Learn
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {intern.whatYouWillLearn.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 bg-gray-50/50 border border-gray-100 p-4 rounded-xl"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">
                  Learning Outcomes
                </h2>
                <ul className="space-y-3">
                  {intern.learningOutcomes.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Technologies */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Technologies Covered
                </h3>
                <div className="flex flex-wrap gap-2">
                  {intern.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white border border-gray-200 text-gray-700 text-sm font-medium px-3 py-1.5 rounded-lg shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Eligibility */}
              <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Eligibility
                </h3>
                <ul className="space-y-3">
                  {intern.eligibility.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed"
                    >
                      <span className="text-primary mt-0.5">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Apply CTA Card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl shadow-gray-200/40 text-center">
                <h3 className="font-bold text-gray-900 mb-2">
                  Ready to start?
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Submit your application to secure your spot in the upcoming cohort.
                </p>
                <Link
                  href={`/apply?internship=${encodeURIComponent(intern.title)}`}
                  className="block w-full bg-primary text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors shadow-md"
                >
                  Apply for this Program
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
