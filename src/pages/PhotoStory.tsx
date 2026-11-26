import "../index.css";
import { useEffect } from "react";
import Footer from "../components/Footer";
import Container from "../components/Container";
import ij11 from "../assets/ij11.webp";

import ij12 from "../assets/ij12.jpg";
import ij13 from "../assets/ij13.jpg";
import ij14 from "../assets/ij14.jpg";
import ij15 from "../assets/ij15.jpg";
import ij16 from "../assets/ij16.jpg";
import ij17 from "../assets/ij17.jpg";
import ij18 from "../assets/ij18.jpg";
// import ij19 from "../assets/ij19.jpg";
import ij20 from "../assets/ij20.jpg";
// import ij21 from "../assets/ij21.jpg";
import ij22 from "../assets/ij22.jpg";
import ij23 from "../assets/ij23.jpg";
import ij24 from "../assets/ij24.jpg";
import ij25 from "../assets/ij25.jpg";

import ij27 from "../assets/ij27.jpg";
import ij28 from "../assets/ij28.jpg";
import ij29 from "../assets/ij29.jpg";
import ij30 from "../assets/ij30.jpg";
import ij31 from "../assets/ij31.jpg";
import ij32 from "../assets/ij32.jpg";

import ij35 from "../assets/ij35.jpg";
import ij36 from "../assets/ij36.jpg";
import ij37 from "../assets/ij37.jpg";
import ij38 from "../assets/ij38.jpg";

type PhotoStoryItem = {
  year: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClass?: string;
  imagePosition?: string;
};

const photoStories: PhotoStoryItem[] = [
  {
    year: "2012",
    category: "Community & Giving Back",
    title: "The Beginning of Giving Back",
    description:
      "Through Shining Youth Club, we organized a fundraising initiative to purchase and distribute winter clothes to people facing the cold. We spent the night travelling around Chittagong to make sure the clothes reached those who needed them.",
    image: ij14,
    imageAlt: "Shining Youth Club winter clothing initiative",
  },
  {
    year: "2013",
    category: "Community Initiative",
    title: "Reaching More Than 1,000 People",
    description:
      "One of Shining Youth Club's largest initiatives took us to a rural community, where we distributed winter clothing to more than 1,000 people. It was a meaningful reminder of what a committed team can accomplish together.",
    image: ij15,
    imageAlt: "Winter clothing distribution initiative",
    imageClass: "aspect-[16/9]",
    imagePosition: "object-[center_30%]",
  },
  {
    year: "2013",
    category: "Leadership & Volunteering",
    title: "Sharing Ideas, Inspiring Volunteers",
    description:
      "I conducted a session for volunteers participating in Warming Destitute, an initiative organized by Shining Youth Club to raise funds and distribute winter clothing to people in need.",
    image: ij12,
    imageAlt: "Volunteer training session",
  },
  {
    year: "2014",
    category: "Leadership",
    title: "Exploring Leadership",
    description:
      "My first event as president of BYLC Graduate Network was titled Exploring Leadership with Ejaj Ahmed. Around 70 participants joined the workshop, led by the founder and chair of Bangladesh Youth Leadership Centre.",
    image: ij24,
    imageAlt: "Leadership workshop",
    imageClass: "aspect-[16/9]",
    imagePosition: "object-[center_30%]",
  },
  {
    year: "2015",
    category: "Entrepreneurship",
    title: "Building a Community Through Team Chittagong",
    description:
      "I co-founded Team Chittagong in 2015. What began as an initiative to help young people develop their skills grew into a community that has trained more than 500 youths for their professional journeys.",
    image: ij35,
    imageAlt: "Team Chittagong members",
    imageClass: "aspect-[16/9]",
    imagePosition: "object-[center_30%]",
  },
  {
    year: "2015",
    category: "Leadership & Culture",
    title: "Celebrating Our Mother Language",
    description:
      "Through BYLC Graduate Network, we organized an event on February 21 to celebrate International Mother Language Day. It was also my final event as the organization's president.",
    image: ij22,
    imageAlt: "International Mother Language Day event",
  },
  {
    year: "2015",
    category: "Creative Exploration",
    title: "An Unexpected Step Behind the Camera",
    description:
      "During the early days of my entrepreneurial journey, I took on a cinematography assignment for a documentary when our designated cinematographer was unavailable. It was an opportunity to learn by doing and step outside my comfort zone.",
    image: ij32,
    imageAlt: "Behind the scenes of a documentary",
  },
  {
    year: "2016",
    category: "Youth Development",
    title: "Access to Future",
    description:
      "Team Chittagong organized its first large-scale event, Access to Future, bringing together more than 100 participants. As founder and president, I shared our mission, vision, and plans for helping young people prepare for the job market.",
    image: ij28,
    imageAlt: "Access to Future event",
  },
  {
    year: "2017",
    category: "Adventure & Exploration",
    title: "A Journey to Keokradong",
    description:
      "A three-day hiking journey from Bandarban to Keokradong and back. Beyond the destination, it was the experience, the people, and the memories along the way that made this adventure unforgettable.",
    image: ij25,
    imageAlt: "Hiking journey in Bandarban",
    imageClass: "aspect-[4/5]",
    imagePosition: "object-[center_30%]",
  },
  {
    year: "2018",
    category: "Learning & Development",
    title: "The Power of Team Building",
    description:
      "I conducted a team-building session for members of the International Federation of Medical Students' Associations (IFMSA). Spending time with such an enthusiastic group made the experience especially rewarding.",
    image: ij30,
    imageAlt: "Team-building session",
  },
  {
    year: "2019",
    category: "Community Support",
    title: "Coming Together in Difficult Times",
    description:
      "During the COVID-19 pandemic, we worked to raise funds and deliver essential supplies to organizations in need. This moment captures a medical equipment donation made to Chittagong Medical Authority on behalf of Beacon Bangladesh and Team Chittagong.",
    image: ij31,
    imageAlt: "Medical equipment donation",
  },
  {
    year: "2021",
    category: "Leadership & Mentorship",
    title: "Inspiring the Next Team",
    description:
      "I conducted a session for the captains during their inauguration event at Team Chittagong, sharing ideas and perspectives with the people taking on new leadership responsibilities.",
    image: ij27,
    imageAlt: "Team Chittagong leadership session",
  },
  {
    year: "2021",
    category: "Digital Marketing",
    title: "Sharing Digital Marketing Insights",
    description:
      "At a session organized by Chittagong University Career Club, I shared practical insights into digital marketing, including useful tactics and strategies for students exploring the field.",
    image: ij20,
    imageAlt: "Digital marketing session",
  },
  {
    year: "2022",
    category: "Business & Partnerships",
    title: "Exploring Opportunities in Healthcare",
    description:
      "Through Healthtrip Bangladesh, I was involved in organizing a seminar on treatment abroad in Chittagong. It was an opportunity to connect people with information and explore new professional partnerships.",
    image: ij16,
    imageAlt: "Healthcare seminar",
  },
  {
    year: "2022",
    category: "Education & Digital Growth",
    title: "Helping Students Understand Digital Marketing",
    description:
      "I conducted a session at East Delta University, organized by the university's Career Club. We explored digital marketing fundamentals, practical social media tools, and ways businesses can use digital channels to grow.",
    image: ij36,
    imageAlt: "University digital marketing session",
  },
  {
    year: "2022",
    category: "Community & Entrepreneurship",
    title: "Seven Years of Team Chittagong",
    description:
      "A memorable celebration of Team Chittagong's seventh anniversary with the co-founders, captains, and associates who helped shape the organization and its journey.",
    image: ij23,
    imageAlt: "Team Chittagong anniversary celebration",
    imageClass: "aspect-[8/6]",
    imagePosition: "object-[center_30%]",
  },
  {
    year: "2022",
    category: "Organizational Development",
    title: "Building Stronger Teams",
    description:
      "I conducted a training session on team building and organizational development for members of Surecell Chattogram, creating an opportunity to exchange ideas about teamwork and effective collaboration.",
    image: ij29,
    imageAlt: "Organizational development training",
  },
  {
    year: "2022",
    category: "Career Development",
    title: "Opening Doors to Digital Careers",
    description:
      "At a session organized by the University of Chittagong History Club, I spoke about careers in digital marketing, the skills needed to enter the industry, and how to adapt to its changing landscape.",
    image: ij18,
    imageAlt: "University career development session",
  },
  {
    year: "2023",
    category: "Entrepreneurship",
    title: "Commitment Beyond the Calendar",
    description:
      "Working on the second day of Eid was simply part of my routine. It reflected the commitment and consistency that had shaped my work across different ventures over the years.",
    image: ij37,
    imageAlt: "A personal moment at work",
    imageClass: "aspect-[4/4]",
    imagePosition: "object-[center_30%]",
  },
  {
    year: "2023",
    category: "Creative Direction",
    title: "Behind the Scenes of a Music Video",
    description:
      "I stepped into the role of director during a music video production. The project went on to achieve 1.5 million organic views, making it a memorable creative experience.",
    image: ij38,
    imageAlt: "Music video production",
  },
  {
    year: "2023",
    category: "Team & Personal Interests",
    title: "A Little Competition, A Lot of Team Spirit",
    description:
      "Sports have always been one of my interests. Playing football with the Lead Bangladesh team every other Thursday helped create a healthy team environment and brought colleagues together outside work.",
    image: ij17,
    imageAlt: "Football with colleagues",
  },
  {
    year: "2024",
    category: "Reflection & Growth",
    title: "Looking Ahead, Always Growing",
    description:
      "A reminder to keep looking ahead. Patience, consistency, and hard work remain important parts of the journey toward meaningful goals. Every experience adds another chapter to the story.",
    image: ij13,
    imageAlt: "A reflective personal moment",
    imageClass: "aspect-[4/5]",
    imagePosition: "object-[center_30%]",
  },
];

const timelineColors = [
  "#E78598", // 2012 - light red
  "#91B3DD", // 2013 - light blue
  "#E78598", // 2014 - light red
  "#91B3DD", // 2015 - light blue
  "#E78598", // 2016 - light red
  "#91B3DD", // 2017 - light blue
  "#E78598", // 2018 - light red
  "#91B3DD", // 2019 - light blue
  "#E78598", // 2021 - light red
  "#91B3DD", // 2022 - light blue
  "#E78598", // 2023 - light red
  "#91B3DD", // 2024 - light blue
];

const photoStoryGroups = photoStories.reduce<
  {
    year: string;
    color: string;
    stories: { story: PhotoStoryItem; index: number }[];
  }[]
>((groups, story, index) => {
  let group = groups.find((item) => item.year === story.year);

  if (!group) {
    group = {
      year: story.year,
      color: timelineColors[groups.length % timelineColors.length],
      stories: [],
    };

    groups.push(group);
  }

  group.stories.push({ story, index });

  return groups;
}, []);

const PhotoStory = () => {
  useEffect(() => {
    const page = document.querySelector("[data-photo-story-page]");
    if (!page) return;

    page.classList.add("photo-story-motion-ready");

    // HERO PHOTO LIFT
    const heroPhoto = page.querySelector("[data-hero-photo]");

    const handleScroll = () => {
      if (window.scrollY > 40) {
        heroPhoto?.classList.add("is-lifted");
      } else {
        heroPhoto?.classList.remove("is-lifted");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // EYEBROW LINE HIGHLIGHT
    const eyebrow = page.querySelector("[data-gallery-eyebrow]");

    const eyebrowObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-highlighted");
            eyebrowObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -12% 0px",
      },
    );

    if (eyebrow) eyebrowObserver.observe(eyebrow);

    // GALLERY STORY REVEAL
    const storyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            storyObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px",
      },
    );

    const stories = page.querySelectorAll("[data-story-row]");
    stories.forEach((story) => storyObserver.observe(story));

    // DESKTOP TIMELINE POSITIONING
    const updateTimelineLines = () => {
      const groups = page.querySelectorAll<HTMLElement>("[data-year-group]");

      groups.forEach((group) => {
        const frames = group.querySelectorAll<HTMLElement>(
          "[data-story-image-frame]",
        );

        const line = group.querySelector<HTMLElement>(
          "[data-year-timeline-line]",
        );

        const yearLabel = group.querySelector<HTMLElement>("[data-year-label]");

        const mobileLine = group.querySelector<HTMLElement>(
          "[data-mobile-timeline-line]",
        );

        const mobileYearLabel = group.querySelector<HTMLElement>(
          "[data-mobile-year-label]",
        );

        if (!frames.length) return;

        const firstFrame = frames[0];
        const lastFrame = frames[frames.length - 1];

        const groupRect = group.getBoundingClientRect();
        const firstRect = firstFrame.getBoundingClientRect();
        const lastRect = lastFrame.getBoundingClientRect();

        // DESKTOP TIMELINE
        if (line && yearLabel) {
          const lineTop = firstRect.top - groupRect.top;
          const lineHeight = lastRect.bottom - firstRect.top;

          line.style.top = `${lineTop}px`;
          line.style.height = `${lineHeight}px`;

          yearLabel.style.top = `${lineTop + lineHeight / 2}px`;
        }

        // MOBILE
if (mobileLine && mobileYearLabel) {
  const yearRect = mobileYearLabel.getBoundingClientRect();

  const lastStory = group.querySelector<HTMLElement>(
    "[data-story-row]:last-child",
  );

  const lastDescription = lastStory?.querySelector<HTMLElement>(
    ".photo-story-copy",
  );

  const descriptionEnd = lastDescription
    ? lastDescription.getBoundingClientRect().bottom
    : lastRect.bottom;

  // Start slightly below the year label
  const mobileLineTop = yearRect.bottom - groupRect.top + 10;

  // End at the bottom of the final description
  const mobileLineHeight =
    descriptionEnd - groupRect.top - mobileLineTop;

  mobileLine.style.top = `${mobileLineTop}px`;
  mobileLine.style.height = `${Math.max(0, mobileLineHeight)}px`;
}
      });
    };

    updateTimelineLines();

    const timelineResizeObserver = new ResizeObserver(updateTimelineLines);

    const timelineGroups =
      page.querySelectorAll<HTMLElement>("[data-year-group]");

    timelineGroups.forEach((group) => {
      timelineResizeObserver.observe(group);
    });

    window.addEventListener("resize", updateTimelineLines);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      eyebrowObserver.disconnect();
      storyObserver.disconnect();
      timelineResizeObserver.disconnect();
      window.removeEventListener("resize", updateTimelineLines);
    };
  }, []);

  return (
    <main
      data-photo-story-page
      className="relative min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752]"
    >
      {/* HERO SECTION */}
      <section className="mt-5 relative isolate overflow-hidden bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] px-5 pb-8 pt-20 sm:px-8 sm:pb-16 sm:pt-24 lg:px-12 lg:pb-10 lg:pt-28">
        {/* BACKGROUND GRADIENTS */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#223752]/10 blur-[120px]" />

          <div className="absolute bottom-0 right-[-10%] h-[350px] w-[450px] rounded-full bg-[#D2223E]/15 blur-[110px]" />
        </div>

        <div className="mx-auto w-full max-w-[1500px]">
          {/* HERO TEXT */}
          <div className="mx-auto max-w-[1000px] text-center">
            {/* HEADING */}
            <h1 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.055em] text-[#223752] sm:text-6xl lg:text-7xl ">
              LIFE IN
              <span className="mt-2 block text-[#D2223E]">MOMENTS.</span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-7 max-w-[760px] text-sm leading-7 text-[#223752]/75 sm:mt-9 sm:text-base sm:leading-8 lg:text-lg">
              Every photograph tells a part of my story. Explore the moments,
              experiences, passions, and milestones that have shaped who I am
              today and discover how I've grown over the past 10+ years.
            </p>
          </div>

          {/* FEATURED IMAGE */}
          <div className="relative mx-auto mt-12 max-w-full sm:mt-16 lg:mt-10">
            <div
              data-hero-photo
              className="rounded-lg relative w-full h-full overflow-hidden sm:rounded-xl"
            >
              {" "}
              <img
                src={ij11}
                alt="A memorable moment from Imtiaj Jehad's journey"
                className="h-full w-full object-cover object-center"
              />
              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#10243B]/70 via-transparent to-[#10243B]/10" />
            </div>
          </div>
        </div>

        {/* EYEBROW */}
        <div
          data-gallery-eyebrow
          className="photo-story-eyebrow mt-22 mb-4 flex items-center justify-center gap-3"
        >
          <span className="photo-story-eyebrow-line h-px w-8 bg-[#D2223E] sm:w-12" />

          <h2 className="text-xl text-center font-bold uppercase tracking-[0.25em] text-[#223752]/55 sm:tracking-[0.35em] sm:text-2xl">
            The Journey <span className="hidden sm:inline">·</span> Through The
            Years
          </h2>

          <span className="photo-story-eyebrow-line h-px w-8 bg-[#D2223E] sm:w-12" />
        </div>
      </section>

      {/* PHOTO STORY GALLERY */}
      <section>
        <Container className="py-5 lg:py-8">
        <div className="mx-auto mt-12 w-full max-w-[1300px] px-4 sm:px-0 lg:mt-17">
          {" "}

          
          {/* TIMELINE */}
          <div className="relative">
            <div className="space-y-0">
              {photoStoryGroups.map((group, groupIndex) => (
                <div
                  key={group.year}
                  data-year-group
                  className="relative pb-14 sm:pb-20 lg:pb-24 last:pb-0"
                >
                  {/* YEAR-SPECIFIC DESKTOP TIMELINE */}
                  <div
                    data-year-timeline-line
                    className="pointer-events-none absolute left-1/2 z-0 hidden w-px -translate-x-1/2 lg:block"
                  >
                    {/* VERTICAL LINE */}
                    <span
                      className="absolute inset-0 left-1/2 w-[2px] -translate-x-1/2"
                      style={{ backgroundColor: group.color }}
                    />

                    {/* TOP DOT */}
                    <span
                      className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />

                    {/* BOTTOM DOT */}
                    <span
                      className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                  </div>

                  {/* ONE YEAR LABEL PER GROUP */}
                  <div
                    data-year-label
                    className="absolute left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 -rotate-90 bg-[#F9FAFB] px-3 py-3 lg:block"
                  >
                    <span className="photo-story-year inline-block whitespace-nowrap text-7xl font-bold tracking-[0.2em]">
                      {group.year}
                    </span>
                  </div>

                  {/* MOBILE YEAR LABEL */}
                  <div
                    data-mobile-year-label
                    className={`relative z-10 mb-3 flex sm:hidden ${
                      groupIndex % 2 === 0
                        ? "justify-end translate-x-3"
                        : "justify-start -translate-x-3"
                    }`}
                  >
                    <span className="photo-story-year whitespace-nowrap text-4xl font-bold tracking-[0.12em]">
                      {group.year}
                    </span>
                  </div>
                  {/* MOBILE TIMELINE */}
                  <div
                    data-mobile-timeline-line
                    className={`pointer-events-none absolute z-0 hidden w-[2px] sm:hidden ${
                      groupIndex % 2 === 0 ? "right-[-7px]" : "left-[-7px]"
                    }`}
                    style={{ backgroundColor: group.color }}
                  >
                    {/* START DOT */}
                    <span
                      className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />

                    {/* END DOT */}
                    <span
                      className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                  </div>

                  <div className="space-y-14 sm:space-y-20 lg:space-y-24">
                    {group.stories.map(({ story, index }) => (
                      <article
                        key={`${story.year}-${index}`}
                        data-story-row
                        data-story-side={
                          index % 2 === 0 ? "image-left" : "image-right"
                        }
                        data-mobile-side={
                          groupIndex % 2 === 0 ? "right" : "left"
                        }
                        className="relative grid grid-cols-1 items-start gap-y-4 sm:items-center sm:gap-7 lg:grid-cols-[minmax(0,1fr)_76px_minmax(0,1fr)] lg:gap-8"
                      >
                        {/* IMAGE */}
                        <div
                          className={`photo-story-image col-start-1 row-start-1 w-full ${
                            index % 2 === 0
                              ? "lg:col-start-1"
                              : "lg:col-start-3"
                          } sm:col-start-auto sm:row-start-auto lg:row-start-1`}
                        >
                          <div
                            data-story-image-frame
                            className={`relative overflow-hidden rounded-xl bg-[#223752]/10 sm:rounded-xl ${
                              story.imageClass || "aspect-[5/4] sm:aspect-[4/3]"
                            }`}
                          >
                            <img
                              src={story.image}
                              alt={story.imageAlt}
                              loading="lazy"
                              className={`h-full w-full object-cover ${
                                story.imagePosition || "object-center"
                              }`}
                            />

                            {/* IMAGE GRADIENT */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10243B]/70 via-transparent to-transparent" />

                            {/* CATEGORY ON IMAGE */}
                            <div className="absolute bottom-4 left-4 z-10 sm:bottom-6 sm:left-6">
                              <span className="inline-flex px-3 py-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md sm:px-4 sm:text-xl">
                                {story.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        {/* YEAR - TABLET ONLY */}
                        <div className="hidden items-center justify-center sm:flex lg:col-start-2 lg:row-start-1">
                          {/* TABLET AND DESKTOP YEAR — ORIGINAL DESIGN */}
                          <span
                            data-story-year
                            className="photo-story-year hidden text-4xl font-bold tracking-[0.2em] sm:block lg:hidden"
                          >
                            {story.year}
                          </span>
                        </div>

                        {/* STORY DESCRIPTION */}
                        <div
                          className={`photo-story-copy col-span-1 row-start-2 w-full sm:col-span-1 sm:row-start-auto lg:row-start-1 ${
                            index % 2 === 1
                              ? "lg:col-start-1"
                              : "lg:col-start-3"
                          }`}
                        >
                          <h3 className="max-w-[520px] text-2xl font-bold leading-tight tracking-[-0.035em] text-[#223752] sm:text-3xl lg:text-[2.5rem]">
                            {story.title}
                          </h3>

                          <p className="mt-5 max-w-[540px] text-justify text-sm leading-7 text-[#223752]/70 sm:text-lg sm:leading-8">
                            {story.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* CLOSING TEXT */}
          <div className="mb-25 border-t border-[#223752]/10 pt-10 text-center sm:mt-15 sm:pt-12">
            <p className="sm:text-lg font-semibold uppercase tracking-[0.3em] text-[#D2223E] ">
              The Journey Continues
            </p>

            <h3 className="mx-auto mt-4 max-w-[750px] text-xl font-bold leading-tight tracking-[-0.035em] text-[#223752] sm:text-3xl">
              Every chapter brings a{" "}
              <span className="mt-3 inline-block rounded-md bg-[#D2223E] px-5 py-2 text-white">
                New Perspective.
              </span>
            </h3>
          </div>
        </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
};

export default PhotoStory;
