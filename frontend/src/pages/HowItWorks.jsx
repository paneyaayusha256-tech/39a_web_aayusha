import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const steps = [
  {
    number: "01",
    title: "Set up your campus",
    description:
      "Create your institution workspace, configure academic terms, and set permissions for admins, teachers, and students.",
  },
  {
    number: "02",
    title: "Add courses & records",
    description:
      "Organize student profiles, publish course catalogs, and assign instructors in minutes with structured records.",
  },
  {
    number: "03",
    title: "Run daily workflows",
    description:
      "Manage enrollments, assignments, and campus updates from any phone, tablet, or desktop browser.",
  },
];

const roles = [
  {
    role: "Administrators",
    summary: "Oversee student records, manage user roles, and keep campus data organized.",
  },
  {
    role: "Teachers",
    summary: "Manage course rosters, share materials, and track student progress.",
  },
  {
    role: "Students",
    summary: "View enrolled courses, check assignments, and stay connected on any screen.",
  },
];

export default function HowItWorks() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <section className="bg-linear-to-b from-brand-50 to-white">
          <Container className="py-16 text-center sm:py-20">
            <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
              How It Works
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              From setup to daily campus operations
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              CampusHub brings administrators, teachers, and students together in three simple steps.
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <Card key={step.number} className="flex flex-col">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-sm font-bold text-brand-700">
                    {step.number}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-slate-900">{step.title}</h2>
                  <p className="mt-2 text-slate-600">{step.description}</p>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-12 sm:py-16">
          <Container>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Built for every role on campus
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-slate-600">
                Each user gets a focused view tailored to what they need to do.
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {roles.map((item) => (
                <Card key={item.role}>
                  <h3 className="text-lg font-semibold text-brand-700">{item.role}</h3>
                  <p className="mt-2 text-slate-600">{item.summary}</p>
                </Card>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button as={Link} to="/contact">
                Get in touch
              </Button>
              <Button as={Link} to="/" variant="outline">
                Back to home
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
