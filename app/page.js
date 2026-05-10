import Link from "next/link";
import internships from "@/lib/internships";
import {
  Code2,
  Database,
  BrainCircuit,
  PenTool,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Clock,
  Award,
  Users,
  Target,
  ChevronRight,
} from "lucide-react";

const getCategoryIcon = (category) => {
  switch (category) {
    case "Development":
      return <Code2 className="w-8 h-8 text-primary" strokeWidth={1.5} />;
    case "Data & Analytics":
      return <Database className="w-8 h-8 text-primary" strokeWidth={1.5} />;
    case "Artificial Intelligence":
      return <BrainCircuit className="w-8 h-8 text-primary" strokeWidth={1.5} />;
    case "Design":
      return <PenTool className="w-8 h-8 text-primary" strokeWidth={1.5} />;
    case "Security":
      return <ShieldCheck className="w-8 h-8 text-primary" strokeWidth={1.5} />;
    default:
      return <Briefcase className="w-8 h-8 text-primary" strokeWidth={1.5} />;
  }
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

const categories = [
  {
    name: "Development",
    icon: <Code2 className="w-8 h-8 text-primary mb-4" strokeWidth={1.5} />,
    description: "Web, Python, and software development programs",
  },
  {
    name: "Data & Analytics",
    icon: <Database className="w-8 h-8 text-primary mb-4" strokeWidth={1.5} />,
    description: "Data Science and analytics internships",
  },
  {
    name: "Artificial Intelligence",
    icon: <BrainCircuit className="w-8 h-8 text-primary mb-4" strokeWidth={1.5} />,
    description: "AI and Machine Learning programs",
  },
  {
    name: "Design",
    icon: <PenTool className="w-8 h-8 text-primary mb-4" strokeWidth={1.5} />,
    description: "UI/UX and product design internships",
  },
  {
    name: "Security",
    icon: <ShieldCheck className="w-8 h-8 text-primary mb-4" strokeWidth={1.5} />,
    description: "Cyber Security and ethical hacking",
  },
];

const reasons = [
  {
    title: "Project-Driven Learning",
    icon: <Target className="w-6 h-6 text-primary" strokeWidth={1.5} />,
    description:
      "Move beyond theory. You will build and deploy real-world applications that solve actual industry problems, giving you a strong portfolio to showcase.",
  },
  {
    title: "Industry Expert Mentorship",
    icon: <Users className="w-6 h-6 text-primary" strokeWidth={1.5} />,
    description:
      "Get direct guidance, code reviews, and career advice from experienced engineers who actively work in leading tech companies.",
  },
  {
    title: "Remote & Flexible",
    icon: <Clock className="w-6 h-6 text-primary" strokeWidth={1.5} />,
    description:
      "Designed specifically for college students. Our 4-week intensive programs are 100% online and allow you to learn on your own schedule.",
  },
  {
    title: "Verified Certification",
    icon: <Award className="w-6 h-6 text-primary" strokeWidth={1.5} />,
    description:
      "Earn a recognized certificate and a letter of recommendation upon successful completion to boost your resume and LinkedIn profile.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-gray-50/50">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute top-48 -left-24 w-72 h-72 bg-blue-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Internship Program 2026 Applications Open
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              Launch Your Tech Career with <span className="text-primary">Nangiv Interns</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              Join intensive 4-week remote internship programs designed to bridge the gap between academic learning and industry expectations. Build real projects, get mentored, and become job-ready.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/internships"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-primary text-white px-8 py-3.5 rounded-lg text-base font-medium hover:bg-primary-dark transition-all shadow-sm hover:shadow-md"
              >
                Browse Programs
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/apply"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3.5 rounded-lg text-base font-medium text-gray-700 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-gray-100 bg-white relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100 py-8">
            <div className="text-center px-4">
              <p className="text-3xl font-bold text-gray-900 tracking-tight">1000+</p>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">Students Trained</p>
            </div>
            <div className="text-center px-4">
              <p className="text-3xl font-bold text-gray-900 tracking-tight">6</p>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">Core Programs</p>
            </div>
            <div className="text-center px-4">
              <p className="text-3xl font-bold text-gray-900 tracking-tight">4</p>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">Weeks Duration</p>
            </div>
            <div className="text-center px-4">
              <p className="text-3xl font-bold text-gray-900 tracking-tight">100%</p>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">Online & Remote</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Internships */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">
                Popular Programs
              </h2>
              <p className="text-gray-600 text-lg">
                Our curriculum is constantly updated to match the latest industry demands. Choose a specialization and start building.
              </p>
            </div>
            <Link
              href="/internships"
              className="inline-flex items-center gap-1 text-primary font-medium hover:text-primary-dark transition-colors"
            >
              View all programs <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internships.slice(0, 3).map((intern) => (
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
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {intern.title}
                  </h3>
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

                  <div className="pt-6 border-t border-gray-100 mt-auto flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">Remote</span>
                    <Link
                      href={`/internships/${intern.id}`}
                      className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:text-primary-dark transition-colors"
                    >
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">
              Designed for Student Success
            </h2>
            <p className="text-gray-600 text-lg">
              We focus strictly on practical experience. No long lectures, just hands-on coding and real-world problem solving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {reasons.map((reason, index) => (
              <div key={index} className="flex gap-4 md:gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gray-900 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to upgrade your skills?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Applications for the 2026 cohort are currently open. Secure your spot today and take the first step towards a successful tech career.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/apply"
              className="inline-flex justify-center items-center px-8 py-3.5 rounded-lg text-base font-semibold text-gray-900 bg-white hover:bg-gray-50 transition-colors shadow-lg"
            >
              Start Application
            </Link>
            <Link
              href="/internships"
              className="inline-flex justify-center items-center px-8 py-3.5 rounded-lg text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
