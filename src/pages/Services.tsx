import { Link } from "react-router-dom";

import BrandsMarquee from "../components/BrandsMarquee";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import Container from "../components/Container";

import {
  Copy,
  BriefcaseBusiness,
  Clapperboard,
  ChartNoAxesCombined,
  Megaphone,
  Globe2,
  CalendarDays,
  Monitor,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

import ij10 from "../assets/ij10.png";
import conBG2 from "../assets/conBG2.jpg";
import consultation from "../assets/consultation.jpg";
import strategy from "../assets/strategy.jpg";
import digitalMarketing from "../assets/digitalMarketing.png";
import development from "../assets/development.png";
import visual from "../assets/visual.png";
import event from "../assets/event.jpg";

const Services = () => {
  const servicesOverview = [
    {
      title: "One-on-One Consultation",
      services: [
        "Marketing & Communications Consultant",
        "Marketing Advisor",
        "Creative Campaign Planner",
        "Paid Media Growth Hacker",
      ],
      image: consultation,
      cardStyle: "bg-[#B51F37]",
    },
    {
      title: "Strategic Planning",
      services: [
        "Business Strategy & Planning",
        "Marketing Strategy",
        "Business Development",
        "Growth Planning",
        "Market Research",
      ],
      image: strategy,
      cardStyle: "bg-[#32677A]",
    },
    {
      title: "Digital Marketing",
      services: [
        "Social Media Marketing",
        "Paid Advertising",
        "SEO & Performance Optimization",
        "Digital Campaign Management",
        "Marketing Analytics",
      ],
      image: digitalMarketing,
      cardStyle: "bg-[#223752]",
    },
    {
      title: "Web & App Development",
      services: [
        "Website Design & Development",
        "User Experience (UX) & Interface (UI)",
        "E-commerce Solutions",
        "Web Application Development",
        "Ongoing Support & Maintenance",
      ],
      image: development,
      cardStyle: "bg-[#223752]",
    },
    {
      title: "Visual Production",
      services: [
        "Commercial Photography",
        "Video Production",
        "Promotional Videos",
        "Social Media Content",
        "Creative Storytelling",
      ],
      image: visual,
      cardStyle: "bg-[#32677A]",
    },
    {
      title: "Event & Activation",
      services: [
        "Event Planning & Management",
        "Brand Activation",
        "Corporate Events",
        "Product Launches",
        "Promotional Campaigns",
      ],
      image: event,
      cardStyle: "bg-[#B51F37]",
    },
  ];

  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const planRef = useRef<HTMLElement | null>(null);
  const [isPlanVisible, setIsPlanVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsPlanVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (planRef.current) {
      observer.observe(planRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const words = ["Growth.", "Visibility.", "Impact.", "Success."];

  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)");

    if (!isMobile.matches) return;

    const cards = document.querySelectorAll(".problem-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cards.forEach((card) => {
              card.classList.remove("is-glowing");
            });

            entry.target.classList.add("is-glowing");
          }
        });
      },
      {
        rootMargin: "-49% 0px -49% 0px",
        threshold: 0,
      },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);
  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#223752]">
      {/* SERVICES HERO */}

      <section className="relative isolate mt-5 w-full overflow-hidden bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] pt-5 lg:pt-8">
        {/* BACKGROUND GRADIENTS */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 left-1/2 h-[400px] w-[650px] -translate-x-1/2 rounded-full bg-[#223752]/10 blur-[120px]" />

          <div className="absolute bottom-[-180px] right-[-5%] h-[400px] w-[400px] rounded-full bg-[#D2223E]/15 blur-[120px]" />
        </div>

        <Container className="py-5 lg:py-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* LEFT SIDE: CONTENT */}
            <div className="flex w-full flex-col items-start">
              {/* Heading */}
              <h1 className="w-full text-4xl font-extrabold leading-[1.1] tracking-normal  lg:text-6xl">
                ONE <span className="text-[#D2223E]">VISION</span>
                <br />
                <span className="sm:whitespace-nowrap">
                  MULTIPLE <span className="text-[#D2223E]">SOLUTIONS.</span>
                </span>
                <br />
                <span className="inline-flex flex-wrap items-baseline gap-x-2 font-extrabold tracking-[0.02em] text-3xl lg:text-5xl">
                  <span>Lasting</span>

                  <span
                    key={activeWord}
                    className="inline-block text-[#D2223E] animate-word-change"
                  >
                    {words[activeWord]}
                  </span>
                </span>
                {/* Blended Curved Accent */}
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-[540px] text-justify text-base leading-7 text-[#223752]/80 sm:text-lg sm:leading-8 lg:mt-9">
                From strategic planning and creative marketing to technology, AI
                implementation, and business development, I bring together the
                right expertise to help businesses grow, innovate, and move
                forward with confidence.
              </p>

              {/* BUTTONS */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {/* SERVICES BUTTON */}
                <Link
                  to="/services"
                  className="rounded-full border border-[#223752] bg-transparent px-6 py-3 text-sm font-semibold text-[#223752] transition duration-300 hover:bg-[#223752] hover:text-white sm:text-base"
                >
                  Services
                </Link>

                {/* LET'S TALK BUTTON */}
                <Link
                  to="/contact"
                  className="rounded-full border border-[#D2223E] bg-[#D2223E]/25 px-6 py-3 text-sm font-semibold text-[#D2223E] transition duration-300 hover:border-[#D2223E] hover:bg-[#D2223E] hover:text-white sm:text-base"
                >
                  Let's Talk
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE: IMAGE */}
            <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl sm:aspect-[4/3.5]">
                <img
                  src={ij10}
                  alt="Imtiaj Jehad"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES OVERVIEW */}
      <section
        id="services-overview"
        className="relative mx-auto w-full max-w-[1440px] px-5 py-20 pt-10 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        {/* SECTION HEADING */}
        <div className="mx-auto mb-12 flex max-w-4xl flex-col items-center text-center sm:mb-16">
          <h2 className="text-3xl font-black leading-[1.1] tracking-tight text-[#223752] sm:text-5xl lg:text-6xl">
            Services That
            <br />
            <span className="text-[#D2223E]"> Move You Forward.</span>
          </h2>

          <p className="mt-5 max-w-md text-base leading-7 text-[#223752]/70 sm:text-lg">
            Solutions for business growth
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {servicesOverview.map((service) => (
            <div
              key={service.title}
              className={`group relative flex min-h-[280px] flex-col justify-start overflow-hidden rounded-xl p-5 text-white sm:min-h-[300px] sm:p-8 lg:min-h-[320px] ${service.cardStyle}`}
            >
              {/* PENTAGON-SHAPED IMAGE — UPPER RIGHT */}
              <div
                className="absolute -right-1 -top-1 h-[65%] w-[58%] overflow-hidden"
                style={{
                  clipPath: "polygon(28% 0, 100% 0, 100% 75%, 55% 100%, 0 45%)",
                }}
              >
                <img
                  src={service.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              {/* SERVICE TITLE */}
              <div className="relative z-10 mt-5 ml-1 w-[30%] max-w-[220px] sm:mt-7 sm:ml-2 lg:h-[120px]">
                <h3
                  className={`text-xl font-bold leading-tight tracking-tight sm:text-2xl ${
                    service.title === "WEB & APP DEVELOPMENT"
                      ? "lg:text-[26px]"
                      : "lg:text-[30px]"
                  }`}
                >
                  {service.title}
                </h3>
              </div>

              {/* SERVICE LIST */}
              <ul className="relative z-10 mt-8 max-w-[65%] space-y-0 text-sm leading-6 text-white/95 sm:mt-10 sm:max-w-[70%] sm:text-[15px] sm:leading-7">
                {service.services.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1 text-white">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/*3 services*/}
      <Container className="py-5 lg:py-8">
        <section ref={sectionRef} className="bg-[#F9FAFB] py-7 sm:py-14">
          <div className="mx-auto grid xl:max-w-7xl items-center gap-10 xl:grid-cols-2 xl:gap-16">
            {/* Left side */}
            <div className="flex items-center gap-5">
              <span className="text-[120px] font-bold leading-none text-[#223752] sm:text-[180px]">
                3
              </span>

              <div>
                <h2 className="text-xl lg:text-3xl font-bold text-[#D2223E] xl:text-4xl">
                  Ways I Can Help You
                </h2>

                <p className="mt-5 xl:max-w-md text-justify leading-relaxed text-black">
                  Make your business growth 4x faster or build your brand's
                  sustainability with personalized consulting, creative
                  marketing, and tech services.
                </p>
              </div>
            </div>

            {/* Right side: animated service cards */}
            <div className="flex flex-col gap-5">
              {[
                {
                  title: "One-on-One Consultation",
                  service: "consultation",
                },
                {
                  title: "Build A Dedicated Team for You within My Team",
                  service: "dedicated-team",
                },
                {
                  title: "Partner as Your Full-Service Marketing Agency",
                  service: "marketing-agency",
                },
              ].map((item, index) => (
                <div
                  className={`group flex min-h-[64px] items-center justify-start text-left sm:justify-center sm:text-center gap-3 rounded-xl border border-[#223752] px-4 py-4 text-base text-[#223752] transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-[#223752] hover:text-white sm:text-lg ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "translate-x-12 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 250}ms` : "0ms",
                  }}
                >
                  <span className="shrink-0 font-bold text-[#D2223E] transition-colors group-hover:text-white">
                    →
                  </span>

                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Container>

      {/* ONE-ON-ONE CONSULTATION SECTION Detailed*/}
      <section
        id="one-on-one-consultation"
        className="relative isolate overflow-hidden py-20 lg:py-28"
        style={{
          backgroundImage: `url(${conBG2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 -z-10 bg-[#14263D]/65" />
        <Container className="py-5 lg:py-8">
          <div className="relative mx-auto max-w-7xl">
            {/* Section heading */}
            <div className="mb-16 text-center lg:mb-24">
              <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl lg:text-6xl">
                One-on-One <br />
                <span className="mt-3 inline-block rounded-md bg-[#B51F37] px-5 py-2 text-white">
                  Consultation
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                Get the right guidance, strategies, and creative direction to
                move your business forward.
              </p>
            </div>

            {/* Consultation layers */}
            <div className="space-y-8 lg:space-y-12">
              {[
                {
                  title: "Marketing & Communications Consultant",
                  duration: "28 Hours / Month · 7 Hours / Week",
                  price: "1,500 CAD",
                  subtitle:
                    "To assist and guide your marketing team to reach organizational goals.",
                  description:
                    "I will create a month-long 360-degree marketing strategy, guide the team to achieve the best results from social media platforms, build a sustainable brand identity, and assist in developing methods to maximize outputs from our efforts.",
                  processTitle: "Our approach to working together",
                  process: [
                    "Conducting an audit",
                    "Developing a strategy",
                    "Streamlining communication methods and channels",
                    "Organizing social media platforms",
                    "Analyzing targets",
                    "Creating a step-by-step plan to achieve the targets",
                    "Executing the plan step-by-step",
                  ],
                },
                {
                  title: "Marketing Advisor",
                  duration: "2 Hours / Week",
                  price: "500 CAD / Month",
                  subtitle: (
                    <>
                      <span className="text-5xl font-extrabold">4</span>
                      {" Months Contract Minimum"}
                    </>
                  ),
                  description:
                    "I offer expert advice to hire and train your marketing team and build a solid strategy to attract more customers/clients. Through weekly advisory sessions, I’ll help you streamline your marketing efforts and create a path to success. Results take time to materialize, and I believe in setting realistic expectations. Your patience and collaboration are key, and I’ll be dedicated to crafting and executing effective marketing plans to ensure success.",
                  processTitle: "",
                  process: [],
                },
                {
                  title: "Creative Campaign Planner",
                  duration: "5 Days / Week · Approx. 35–40 Hours",
                  price: "2,500 CAD",
                  subtitle:
                    "Result-driven campaign planning for multi-channel or 360-degree marketing campaigns.",
                  description:
                    "As a Creative Campaign Planner, I will develop result-driven and comprehensive campaigns for your business. These campaigns will cover multi-channel or 360-degree marketing strategies to ensure maximum reach and impact. Whether it’s for a product launch, seasonal promotion, or quarterly, half-yearly, or yearly campaigns, my focus will be on creating measurable outcomes and aligning efforts with your goals.",
                  processTitle: "How the process will work",
                  process: [
                    "Understanding the Objectives",
                    "Market Research",
                    "Strategy Development",
                    "Campaign Theme and Messaging",
                    "Timeline and Execution Plan",
                    "Guidance and Supervision",
                    "Performance Tracking and Optimization",
                  ],
                },
                {
                  title: "Paid Media Growth Hacker",
                  duration: "15% of the Media Budget",
                  price: "Minimum Budget: 1,000 USD",
                  subtitle:
                    "Driving measurable growth through strategic, data-driven paid media campaigns.",
                  description:
                    "Whether you’re aiming to boost brand awareness, drive traffic, generate leads, or increase sales, I will help you maximize your media budget and achieve significant returns on investment.",
                  processTitle: "How the process will work",
                  process: [
                    "Understanding Your Goals",
                    "Audit and Analysis",
                    "Channel Selection",
                    "Ad Strategy and Planning",
                    "Ad Creation and Setup",
                    "Campaign Launch and Monitoring",
                    "Optimization",
                    "Reporting and Insights",
                  ],
                },
              ].map((item, index) => {
                const reversed = index % 2 !== 0;

                return (
                  <div
                    key={item.title}
                    id={
                      [
                        "marketing-communications",
                        "marketing-advisor",
                        "creative-campaign",
                        "paid-media",
                      ][index]
                    }
                    className={`grid items-stretch gap-5 lg:grid-cols-2 lg:gap-10 ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    {/* Service heading side */}
                    <div className="flex flex-col justify-center py-6 lg:py-12">
                      <h3 className="max-w-xl text-2xl font-black uppercase leading-tight text-white sm:text-3xl lg:text-5xl">
                        {item.title}
                      </h3>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <span className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white/85 sm:text-lg">
                          {item.duration}
                        </span>

                        <span className="rounded-full bg-[#D2223E] px-4 py-2 text-xs font-bold text-white sm:text-lg">
                          {item.price}
                        </span>
                      </div>
                    </div>

                    {/* Transparent description card */}
                    <div className="rounded-2xl border border-white/20 bg-white/[0.10] p-6 shadow-xl backdrop-blur-md sm:p-8 lg:p-10">
                      <h4 className="mb-4 text-lg font-bold leading-snug text-white sm:text-2xl">
                        {item.subtitle}
                      </h4>

                      <p className="text-sm leading-7 text-white/75 text-justify sm:text-base sm:leading-8">
                        {item.description}
                      </p>

                      {item.process.length > 0 && (
                        <div className="mt-7 border-t border-white/20 pt-6">
                          <h5 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
                            {item.processTitle}
                          </h5>

                          <div className="grid gap-3 sm:grid-cols-2">
                            {item.process.map((step, stepIndex) => (
                              <div
                                key={step}
                                className="flex items-start gap-3"
                              >
                                <span className="mt-0.5 text-sm font-bold text-white">
                                  {String(stepIndex + 1).padStart(2, "0")}
                                </span>

                                <p className="text-sm leading-6 text-white/85">
                                  {step}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* PROBLEM SECTION */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#F0F2F8] via-[#F9FAFB] to-[#FCECEF] py-20 lg:py-28">
        {/* Subtle decorative gradient shades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#223752]/[0.06] blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#D2223E]/[0.07] blur-[120px]"
        />
        <Container className="py-5 lg:py-8">
          <div className="relative mx-auto max-w-7xl">
            {/* CENTERED HEADING */}
            <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
              <h2 className="text-3xl font-black leading-tight text-[#223752] sm:text-4xl lg:text-6xl">
                The Cost of Marketing
                <span className="mt-2 inline-block rounded-md bg-[#D2223E] px-4 py-1 text-white">
                  Without a Strategy
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#223752]/70 sm:text-base">
                Without a clear marketing direction, businesses can lose
                valuable opportunities, waste resources, and struggle to achieve
                sustainable growth.
              </p>
            </div>

            {/* FOUR MARKETING CHALLENGES */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7">
              {[
                {
                  title: "Missing Audience Expectations",
                  description:
                    "Marketing efforts fail to reach the people who are most likely to become your customers.",
                  number: "01",
                },
                {
                  title: "Lack of Strategic Direction",
                  description:
                    "Without a clear marketing plan, businesses struggle to maintain consistency and achieve their goals.",
                  number: "02",
                },
                {
                  title: "Wasted Marketing Budget",
                  description:
                    "Poor planning and targeting can lead to unnecessary spending and limited returns on marketing investments.",
                  number: "03",
                },
                {
                  title: "Substantial Long-Term Losses",
                  description:
                    "Disconnected marketing activities make it difficult to build a sustainable path towards long-term growth.",
                  number: "04",
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="problem-card group rounded-2xl border border-[#223752]/10 bg-white/70 p-6 shadow-[0_8px_25px_rgba(34,55,82,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#D2223E]/25 hover:bg-white hover:shadow-[0_14px_30px_rgba(34,55,82,0.10)] sm:p-8"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="h-1 w-12 rounded-full bg-[#D2223E]" />

                    <span className="text-sm font-bold tracking-widest text-[#223752]/35">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="max-w-sm text-xl font-extrabold leading-snug text-[#223752] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-justify text-[#223752]/70 sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* YEARLY STRATEGIC MARKETING PLAN */}
      <Container className="py-5 lg:py-8">
        <section ref={planRef} className="bg-[#F9FAFB] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              {/* LEFT: HEADING AND DESCRIPTION */}
              <div>
                <h2 className="max-w-xl text-3xl font-black uppercase leading-tight text-[#223752] sm:text-4xl lg:text-5xl">
                  Get a Yearly
                  <span className="block">Strategic</span>
                  <span className="block text-[#D2223E]">Marketing Plan</span>
                </h2>

                <p className="mt-7 max-w-lg text-base text-justify leading-8 text-[#223752]/80 sm:text-lg">
                  Creating a yearly strategic marketing plan is essential for
                  achieving your business goals, and I’m here to guide and
                  assist you in this process. I will help you identify what
                  needs to be planned, what actions need to be taken, and
                  develop an execution plan for your team.
                </p>

                <div className="mt-7 h-1 w-16 rounded-full bg-[#D2223E]" />
              </div>

              {/* RIGHT: FLOWER-SHAPED MARKETING PLAN */}
              <div
                className={`marketing-flower ${
                  isPlanVisible ? "is-visible" : ""
                }`}
              >
                {/* CENTRAL ELEMENT */}
                <div className="marketing-center">
                  <h3 className="mt-2 text-xl font-black uppercase leading-tight text-[#223752]">
                    Yearly
                    <span className="block">Marketing</span>
                    <span className="block">Plan</span>
                  </h3>
                </div>

                {[
                  {
                    number: "01",
                    title: "Understanding the Goal",
                  },
                  {
                    number: "02",
                    title: "Analyzing Competitors",
                  },
                  {
                    number: "03",
                    title: "Individual Planning for ATL, BTL, TTL",
                  },
                  {
                    number: "04",
                    title: "Organizing Social Handles",
                  },
                  {
                    number: "05",
                    title: "Paid Ads, Revenue",
                  },
                  {
                    number: "06",
                    title: "Generating Profit",
                  },
                ].map((step, index) => (
                  <div
                    key={step.number}
                    className={`flower-step flower-step-${index + 1}`}
                    style={{ animationDelay: `${index * 400}ms` }}
                  >
                    <div className="flower-step-content">
                      <span className="text-3xl font-black text-[#D2223E]">
                        {step.number}
                      </span>

                      <h3 className="mt-2 text-sm font-semibold sm:font-bold leading-tight text-[#223752] sm:text-lg">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Container>

      {/* WHY I AM THE BEST FIT */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F0EFFA] via-[#E9E8F7] to-[#DCE7FA] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Container className="py-5 lg:py-8">
          <div className="mx-auto max-w-7xl">
            {/* SECTION HEADING */}
            <div className="mb-14 text-center sm:mb-16">
              <h2 className="text-3xl font-black leading-tight text-[#223752] sm:text-4xl lg:text-6xl">
                Why I Am the{" "}
                <span className="mt-5 inline-block rounded-md bg-[#D2223E] px-3 py-1">
                  <span className="relative z-10 text-white">Best Fit</span>
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#223752]/75 sm:text-base">
                A combination of creativity, strategic thinking, and proven
                experience to help businesses achieve meaningful growth.
              </p>
            </div>

            {/* EXPERIENCE CARDS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Copy,
                  title: "7,000+ Impactful Copies",
                  description:
                    "Wrote engaging and result-driven copies that connect brands with their audiences.",
                  color: "text-[#D2223E]",
                  iconBg: "bg-[#FCE3E8]",
                },
                {
                  icon: BriefcaseBusiness,
                  title: "400+ Brands",
                  description:
                    "Collaborated with brands across diverse industries to support their growth.",
                  color: "text-[#32677A]",
                  iconBg: "bg-[#DCEFF3]",
                },
                {
                  icon: Clapperboard,
                  title: "50+ AVs, OVCs & Films",
                  description:
                    "Directed audiovisual productions, online video commercials, and music films.",
                  color: "text-[#7654C8]",
                  iconBg: "bg-[#EAE3FC]",
                },
                {
                  icon: ChartNoAxesCombined,
                  title: "$6M+ Ad Budget Managed",
                  description:
                    "Managed digital advertising campaigns across Google, Meta, and other platforms.",
                  color: "text-[#168B72]",
                  iconBg: "bg-[#D9F4EA]",
                },
                {
                  icon: Megaphone,
                  title: "500+ Campaigns",
                  description:
                    "Executed successful marketing campaigns designed to create impact and drive results.",
                  color: "text-[#D2223E]",
                  iconBg: "bg-[#FCE3E8]",
                },
                {
                  icon: Globe2,
                  title: "Global Client Experience",
                  description:
                    "Worked with diverse international clients and understood different markets and audiences.",
                  color: "text-[#32677A]",
                  iconBg: "bg-[#DCEFF3]",
                },
                {
                  icon: CalendarDays,
                  title: "100+ Events Organized",
                  description:
                    "Organized events with precision, creativity, and attention to every detail.",
                  color: "text-[#7654C8]",
                  iconBg: "bg-[#EAE3FC]",
                },
                {
                  icon: Monitor,
                  title: "200+ Websites",
                  description:
                    "Developed engaging and impactful content for websites across different industries.",
                  color: "text-[#168B72]",
                  iconBg: "bg-[#D9F4EA]",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group flex min-h-[235px] flex-col items-center rounded-xl border border-white/70 bg-white/65 px-5 py-7 text-center shadow-[0_8px_24px_rgba(34,55,82,0.10)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/90 hover:shadow-[0_16px_32px_rgba(34,55,82,0.16)]"
                >
                  {/* ICON */}
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${item.iconBg} ${item.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <item.icon size={27} strokeWidth={2.3} />
                  </div>

                  {/* BOLD HEADING */}
                  <h3 className="text-lg font-extrabold leading-snug text-[#223752] sm:text-xl">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-2 text-sm leading-6 text-[#223752]/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Brands Marquee Section */}
      <BrandsMarquee />

      <CTASection />
      <Footer />
    </main>
  );
};

export default Services;
