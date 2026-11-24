import "../index.css";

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
  },
  {
    year: "2015",
    category: "Entrepreneurship",
    title: "Building a Community Through Team Chittagong",
    description:
      "I co-founded Team Chittagong in 2015. What began as an initiative to help young people develop their skills grew into a community that has trained more than 500 youths for their professional journeys.",
    image: ij35,
    imageAlt: "Team Chittagong members",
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
  },
];

const PhotoStory = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752]">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-24 lg:px-12 lg:pb-20 lg:pt-28">
        {/* BACKGROUND GRADIENTS */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#6E94C4]/15 blur-[120px]" />

          <div className="absolute bottom-0 right-[-10%] h-[350px] w-[450px] rounded-full bg-[#D2223E]/[0.07] blur-[110px]" />
        </div>

        <div className="mx-auto w-full max-w-[1400px]">
          {/* HERO TEXT */}
          <div className="mx-auto max-w-[1000px] text-center">
            {/* HEADING */}
            <h1 className="text-[clamp(2rem,4.2vw,6.8rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.055em] text-[#223752]">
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
            <div className="group relative w-full h-full overflow-hidden rounded-xl">
              <img
                src={ij11}
                alt="A memorable moment from Imtiaj Jehad's journey"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
              />

              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#10243B]/70 via-transparent to-[#10243B]/10" />

              {/* IMAGE LABELS
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:p-10">

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 sm:text-xs">
                    A Personal Collection
                  </p>

                  <h2 className="mt-2 text-xl font-semibold tracking-wide text-white sm:text-2xl lg:text-3xl">
                    Moments That Made Me
                  </h2>
                </div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/75 sm:text-xs">
                  Memories · Experiences · Growth
                </p>

              </div> */}
            </div>
          </div>
        </div>

        {/* EYEBROW */}
        <div className="mt-22 mb-6 flex items-center justify-center gap-3 sm:mb-8">
          <span className="h-px w-8 bg-[#D2223E] sm:w-12" />

          <h2 className="text-2xl font-bold uppercase tracking-[0.25em] text-[#223752]/55 sm:tracking-[0.35em]">
            The Journey · Through The Years
          </h2>

          <span className="h-px w-8 bg-[#D2223E] sm:w-12" />
        </div>

        {/* PHOTO STORY GALLERY */}
        <div className="mx-auto mt-16 w-full max-w-[1300px] sm:mt-20 lg:mt-24">
          {/* TIMELINE */}
          <div className="relative">
            {/* DESKTOP TIMELINE LINE */}
            <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-[#223752]/10 lg:block" />

            <div className="space-y-14 sm:space-y-20 lg:space-y-24">
              {photoStories.map((story, index) => (
                <article
                  key={`${story.year}-${index}`}
                  className={`group relative flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-center lg:gap-20 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* TIMELINE DOT */}
                  <span className="absolute left-1/2 top-1/2 z-10 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#F9FAFB] bg-[#D2223E] shadow-[0_0_0_5px_rgba(210,34,62,0.10)] lg:block" />

                  {/* IMAGE */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#223752]/10 sm:rounded-2xl">
                      <img
                        src={story.image}
                        alt={story.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />

                      {/* IMAGE OVERLAY */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10243B]/25 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-30" />

                      {/* YEAR LABEL */}
                      <div className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-[#10243B]/50 px-4 py-2 backdrop-blur-md sm:bottom-6 sm:left-6">
                        <span className="text-xs font-semibold tracking-[0.18em] text-white">
                          {story.year}
                        </span>
                      </div>

                      {/* IMAGE NUMBER */}
                      <div className="absolute right-4 top-4 text-xs font-medium tracking-[0.2em] text-white/80 sm:right-6 sm:top-6">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(photoStories.length).padStart(2, "0")}
                      </div>
                    </div>
                  </div>

                  {/* STORY CONTENT */}
                  <div className="w-full lg:w-1/2 lg:px-5">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold tracking-[0.12em] text-[#D2223E]">
                        {story.year}
                      </span>

                      <span className="h-px w-8 bg-[#D2223E]/50" />

                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#223752]/50 sm:text-[10px]">
                        {story.category}
                      </span>
                    </div>

                    <h3 className="max-w-[520px] text-2xl font-bold leading-tight tracking-[-0.035em] text-[#223752] transition-colors duration-300 group-hover:text-[#D2223E] sm:text-3xl lg:text-[2.5rem]">
                      {story.title}
                    </h3>

                    <p className="mt-5 max-w-[540px] text-sm leading-7 text-[#223752]/70 sm:text-base sm:leading-8">
                      {story.description}
                    </p>

                   
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* CLOSING TEXT */}
          <div className="mt-20 border-t border-[#223752]/10 pt-10 text-center sm:mt-28 sm:pt-14">
            <p className="text-lg font-semibold uppercase tracking-[0.3em] text-[#D2223E] ">
              The Journey Continues
            </p>

            <h3 className="mx-auto mt-4 max-w-[750px] text-2xl font-bold leading-tight tracking-[-0.035em] text-[#223752] sm:text-4xl lg:text-5xl">
              Every chapter brings a new perspective.
            </h3>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PhotoStory;
