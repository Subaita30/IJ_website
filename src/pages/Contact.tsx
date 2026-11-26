import Footer from "../components/Footer";
import Container from "../components/Container";

import { useState } from "react";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

const visitorTypes = ["Founder", "Marketer", "Student", "Others"];

const companySizes = [
  "Just me",
  "1–19 people",
  "20–49 people",
  "50–200 people",
  "More than 200 people",
];

const services = [
  "Marketing Strategy",
  "Branding",
  "Digital Marketing",
  "Social Media Marketing",
  "Web Development",
  "Consultation",
  "Other",
];

export default function Contact() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Frontend form only. Connect a backend or form service
    // before using this form to receive real inquiries.
    setStatus(
      "Your form layout is ready, but message delivery has not been connected yet.",
    );
  };

  return (
    <main className="relative isolate overflow-hidden bg-[#F9FAFB] text-[#223752]">
      {/* HERO SECTION */}
      <section className="relative isolate mt-5 overflow-hidden bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
        {/* GRADIENT ACCENTS */}
        <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[400px] w-[650px] -translate-x-1/2 rounded-full bg-[#223752]/10 blur-[120px]" />

        <div className="pointer-events-none absolute bottom-[-180px] right-[-5%] -z-10 h-[400px] w-[400px] rounded-full bg-[#D2223E]/15 blur-[120px]" />

        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center text-center">
          {/* HEADING */}
          <h1 className="max-w-5xl text-4xl font-black leading-[1.12] tracking-tight text-[#223752] sm:text-6xl lg:text-7xl">
            Have an Idea?
            <br />
            Let's Make It <span className="text-[#D2223E]">Happen.</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#526174] sm:text-base sm:leading-8 lg:text-lg">
            Whether you're building a brand, growing a business, or exploring a
            new opportunity, let's start a conversation and create something
            meaningful together.
          </p>

          {/* CTA */}
          <a
            href="#contact-form"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#D2223E] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#D2223E]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#223752] hover:shadow-xl sm:px-10"
          >
            Start a Conversation
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* BOTTOM LABELS */}
          <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-[#223752]/15 pt-7 sm:mt-20 sm:gap-x-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#526174] sm:text-xs">
              Marketing & Strategy
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#526174] sm:text-xs">
              Creative Collaboration
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#526174] sm:text-xs">
              Business Growth
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM + DETAILS */}
      <section
        id="contact-form"
        className="relative px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >

        <Container className="py-5 lg:py-8">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          {/* LEFT - CONTACT FORM */}
          <div className="rounded-2xl border border-[#223752]/10 bg-white p-6 shadow-[0_15px_60px_rgba(34,55,82,0.07)] sm:p-9 lg:p-12">
            <div className="mb-9">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D2223E]">
                Your Next Step Starts Here
              </p>

              <h2 className="text-3xl font-black leading-tight text-[#223752] sm:text-4xl">
                Tell Me About Your{" "}
                <span className="text-[#D2223E]">Project.</span>
              </h2>

              <p className="mt-4 text-sm text-justify leading-7 text-[#64748B] sm:text-base">
                Share a few details about yourself and what you're looking to
                achieve. This will help me understand how I can best support
                you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* PERSONAL INFORMATION */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold text-[#223752]"
                  >
                    Full Name <span className="text-[#D2223E]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Your full name"
                    required
                    className="w-full rounded-xl border border-[#223752]/15 bg-[#F9FAFB] px-4 py-3.5 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#223752]"
                  >
                    Email Address <span className="text-[#D2223E]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-[#223752]/15 bg-[#F9FAFB] px-4 py-3.5 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-[#223752]"
                  >
                    Phone Number <span className="text-[#D2223E]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    required
                    className="w-full rounded-xl border border-[#223752]/15 bg-[#F9FAFB] px-4 py-3.5 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="website"
                    className="mb-2 block text-sm font-semibold text-[#223752]"
                  >
                    Website / LinkedIn Link
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    placeholder="https://yourwebsite.com"
                    className="w-full rounded-xl border border-[#223752]/15 bg-[#F9FAFB] px-4 py-3.5 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
                  />
                </div>
              </div>

              {/* VISITOR TYPE */}
              <div>
                <p className="mb-3 text-sm font-semibold text-[#223752]">
                  What describes you?
                </p>

                <div className="flex flex-wrap gap-2">
                  {visitorTypes.map((type) => (
                    <label key={type} className="group cursor-pointer">
                      <input
                        type="radio"
                        name="visitorType"
                        value={type}
                        className="peer sr-only"
                        required
                      />
                      <span className="inline-flex rounded-full border border-[#223752]/15 px-5 py-2.5 text-sm text-[#526174] transition duration-300 group-hover:border-[#D2223E] peer-checked:border-[#D2223E] peer-checked:bg-[#D2223E] peer-checked:text-white">
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* COMPANY SIZE */}
              <div>
                <label
                  htmlFor="companySize"
                  className="mb-3 block text-sm font-semibold text-[#223752]"
                >
                  How big is your company?
                  <span className="ml-2 text-xs font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <select
                  id="companySize"
                  name="companySize"
                  defaultValue=""
                  className="w-full rounded-xl border border-[#223752]/15 bg-[#F9FAFB] px-4 py-3.5 text-sm text-[#526174] outline-none transition focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
                >
                  <option value="" disabled>
                    Select company size
                  </option>
                  {companySizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              {/* SERVICE INTEREST */}
              <div>
                <p className="mb-2 text-sm font-semibold text-[#223752]">
                  What are you interested in?
                  <span className="ml-2 text-xs font-normal text-gray-400">
                    (Select all that apply)
                  </span>
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((service) => (
                    <label
                      key={service}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#223752]/10 bg-[#F9FAFB] px-4 py-3 transition hover:border-[#D2223E]/50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => toggleService(service)}
                        className="h-4 w-4 accent-[#D2223E]"
                      />
                      <span className="text-sm text-[#526174]">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-[#223752]"
                  >
                    Where can I help you the most?
                  </label>

                  <span className="text-xs font-medium tabular-nums text-gray-400">
                    {message.length} / 180
                  </span>
                </div>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={180}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a little about your goals..."
                  className="w-full resize-none rounded-xl border border-[#223752]/15 bg-[#F9FAFB] px-4 py-3.5 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#D2223E] focus:ring-2 focus:ring-[#D2223E]/10"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#D2223E] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#223752] sm:w-auto sm:min-w-[210px]"
              >
                Submit Inquiry
              </button>

              {status && (
                <p
                  role="status"
                  className="rounded-xl border border-[#D2223E]/20 bg-[#D2223E]/5 p-4 text-sm leading-6 text-[#223752]"
                >
                  {status}
                </p>
              )}
            </form>
          </div>

          {/* RIGHT - CONTACT INFORMATION */}
          <aside className="space-y-7 lg:sticky lg:top-28">
            {/* INTRODUCTION */}
            <div>
              <h2 className="text-3xl font-black leading-tight text-[#223752] sm:text-4xl">
                Prefer a Direct{" "}
                <span className="text-[#D2223E]">Conversation?</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                For inquiries, collaborations, or assistance, feel free to reach
                out through the contact options below.
              </p>
            </div>

            {/* PHONE CARD */}
            <a
              href="tel:+17092195878"
              className="group flex items-center gap-4 rounded-2xl border border-[#223752]/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D2223E]/10 text-[#D2223E]">
                <Phone size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Phone
                </p>
                <p className="mt-1 text-base font-bold text-[#223752]">
                  +1 709 219 5878
                </p>
              </div>

              <ArrowUpRight
                size={19}
                className="shrink-0 text-[#D2223E] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* EMAIL CARD */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#223752]/10 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D2223E]/10 text-[#D2223E]">
                <Mail size={21} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Email
                </p>
                <p className="mt-1 text-sm font-semibold text-[#223752]">
                  Send your inquiry through the form
                </p>
              </div>
            </div>

            {/* ADDRESS CARD */}
            <div className="rounded-2xl border border-[#223752]/10 bg-white p-6 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D2223E]/10 text-[#D2223E]">
                  <MapPin size={21} />
                </div>

                <h3 className="text-lg font-bold text-[#223752]">Locations</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="mb-2 text-sm font-bold text-[#D2223E]">
                    Canada
                  </p>
                  <p className="text-sm leading-7 text-[#64748B]">
                    136 Bonaventure Ave,
                    <br />
                    St. John's, NL, Canada
                  </p>
                </div>

                <div className="h-px bg-[#223752]/10" />

                <div>
                  <p className="mb-2 text-sm font-bold text-[#D2223E]">
                    Chittagong
                  </p>
                  <p className="text-sm leading-7 text-[#64748B]">
                    O.R. Nizam Road, Road 1,
                    <br />
                    House 8, GEC.
                  </p>
                </div>

                <div className="h-px bg-[#223752]/10" />

                <div>
                  <p className="mb-2 text-sm font-bold text-[#D2223E]">Dhaka</p>
                  <p className="text-sm leading-7 text-[#64748B]">
                    House 751 (Lift: 2), Road 11,
                    <br />
                    Avenue 04, Mirpur DOHS.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
