import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const initialForm = {
  name: "",
  email: "",
  role: "Student",
  message: "",
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your full name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  }
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedData({ ...formData });
    setFormData(initialForm);
    setErrors({});
  }

  function handleReset() {
    setSubmittedData(null);
    setErrors({});
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <section className="bg-linear-to-b from-brand-50 to-white">
          <Container className="py-16 text-center sm:py-20">
            <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
              Contact Us
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              We&apos;d love to hear from you
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Have questions about CampusHub or want to set up your institution? Send us a message.
            </p>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container>
            <div className="grid gap-8 lg:grid-cols-5">
              <Card className="h-fit lg:col-span-2">
                <h2 className="text-xl font-bold text-slate-900">CampusHub Support</h2>
                <p className="mt-2 text-slate-600">
                  Our team helps schools and universities get started with student records, courses, and role-based access.
                </p>
                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-900">Email</dt>
                    <dd className="text-slate-600">support@campushub.edu</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Hours</dt>
                    <dd className="text-slate-600">Monday – Friday, 9:00 AM – 5:00 PM</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Response time</dt>
                    <dd className="text-slate-600">Within 1 business day</dd>
                  </div>
                </dl>
              </Card>

              <Card className="lg:col-span-3">
                {submittedData ? (
                  <div className="py-6 text-center sm:text-left" role="status">
                    <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
                      Message Received
                    </span>
                    <h2 className="mt-4 text-2xl font-bold text-slate-900">
                      Thanks for reaching out, {submittedData.name}!
                    </h2>
                    <p className="mt-2 text-slate-600">
                      We have received your inquiry as a <span className="font-medium text-slate-900">{submittedData.role}</span> and will reply to{" "}
                      <span className="font-medium text-slate-900">{submittedData.email}</span> soon.
                    </p>
                    <div className="mt-6">
                      <Button type="button" onClick={handleReset} variant="outline">
                        Send another message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-900">
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Aayusha Sharma"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-900">
                          Email address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="you@campus.edu"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="role" className="block text-sm font-semibold text-slate-900">
                          Role
                        </label>
                        <select
                          id="role"
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        >
                          <option value="Student">Student</option>
                          <option value="Teacher">Teacher</option>
                          <option value="Administrator">Administrator</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-slate-900">
                        Message <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="Tell us how we can help..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                      )}
                    </div>

                    <Button type="submit" className="w-full sm:w-auto">
                      Send message
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
