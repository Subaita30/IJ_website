import { motion } from "motion/react";
import Container from "../components/Container";
import leadbangladesh from "../assets/leadbangladesh.jpg";
import teamctg from "../assets/teamctg.jpg";
import leadlife from "../assets/leadlife.jpg";
import thetrainer from "../assets/thetrainer.jpg";
import leadmarketing from "../assets/leadmarketing.jpg";

const journeyItems = [
  {
    image: leadbangladesh,
    title: "Salesman to Agency Owner",
    subtitle: "Text.com to Lead Bangladesh Ltd",
    description:
      "I started my entrepreneurial journey by establishing Text.com in 2014, where I sold SMS marketing, created social media pages, and ran paid advertisements. Then, in 2015, along with my fellow co-founders, I launched Lead Bangladesh Ltd., a full-service marketing and tech company. We started with just one lakh BDT, borrowed from a friend, and have since grown it into a thriving business.",
  },
  {
    image: teamctg,
    title: "Non-Profit Journey",
    subtitle: "",
    description:
      "My journey in the nonprofit world began in 2012 when my co-founder and I established a social organization called Shining Youth Club. We ran it successfully for two years, but eventually, we decided to pursue different paths, leading to the organization's closure. This was my first failure, as I had to bring the organization to an end. In 2015, I co-founded Team Chittagong, a youth organization that is working relentlessly to upskill youth and empower people sustainably. Over the years, we have trained more than 500 young individuals, all of whom have successfully entered the job market, with some now holding top positions in their respective companies.",
  },
  {
    image: leadlife,
    title: "Another Could-Be Failure",
    subtitle: "",
    description:
      "In 2020, we started an e-commerce venture called Lead Life Limited. During the COVID-19 pandemic, we received a great response initially, but later, we fell into the trap of investment challenges and had to put it on pause. This was another failed attempt, but I still have hopes of reviving it in the near future.",
  },
  {
    image: thetrainer,
    title: "My Ed-Tech Failure",
    subtitle: "",
    description:
      "I launched an ed-tech platform called The Trainer, creating videos with some prominent teachers on specific subjects. However, at that time, I couldn’t allocate enough focus and attention to the venture. As a result, I ultimately had to stop it. One of the most remarkable lessons I learned from this experience is the importance of thinking carefully before committing my focus. Wise allocation of time is important to achieve the best result.",
  },
  {
    image: leadmarketing,
    title: "Officially Global: Lead Marketing Inc.",
    subtitle: "",
    description:
      "In 2023, my life partner and I launched our global venture, Lead Marketing Inc., from Canada. Since then, we have been proudly serving clients across North America, the EU, and UAE from our Canadian base.",
  },
];

const itemVariants = {
  hidden: (index: number) => ({
    opacity: 0,
    x: index % 2 === 0 ? -80 : 80,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const TenYearsJourney = () => {
  return (
    <section className="overflow-hidden bg-[#F9FAFB] px-5 py-16 sm:px-8 sm:py-18 lg:px-12 lg:py-18">
     <Container className="py-5 lg:py-8">
      <div className="mx-auto w-full max-w-[1300px]">
        {/* SECTION HEADING */}
        <div className="-mt-6 mb-12 text-center sm:mb-16">
          <h2 className="text-3xl font-black tracking-tight text-[#223752] sm:text-4xl lg:text-5xl">
            The <span className="text-[#D2223E]">Story</span> Behind 
            <span className="block sm:inline">
              {" "}
              the <span className="text-[#D2223E]">Ventures</span>
            </span>
          </h2>
        </div>

        {/* JOURNEY ITEMS */}
        <div className="space-y-8 sm:space-y-10 lg:space-y-12">
          {journeyItems.map((item, index) => (
            <motion.div
              key={item.title}
              custom={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.25,
              }}
              className={`flex flex-col items-stretch gap-3 sm:gap-6 lg:flex-row lg:items-center lg:gap-8 ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* IMAGE */}
              <div className="flex w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#223752]/10 bg-white p-0 shadow-sm sm:p-0 lg:w-[17%]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[150px] w-full object-contain sm:h-[180px]"
                />
              </div>

              {/* DESCRIPTION BOX */}
              <div className="flex min-w-0 flex-1 flex-col justify-center rounded-2xl border border-[#223752]/15 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 lg:p-4">
                {/* STORY TITLE */}
                <div className="mb-4">
                  <h3 className="text-xl font-black leading-snug text-[#223752] sm:text-2xl lg:text-3xl">
                    {item.title}
                  </h3>

                  {item.subtitle && (
                    <h4 className="mt-1 text-lg font-bold leading-snug text-[#D2223E] sm:text-xl">
                      {item.subtitle}
                    </h4>
                  )}
                </div>

                {/* STORY DESCRIPTION */}
                <p className="text-sm leading-7 text-[#364153] sm:text-base sm:leading-8">
                  {item.description}
                </p>

                {/* BOTTOM ACCENT */}
                <div className="mt-6 h-[2px] w-16 bg-[#D2223E]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      </Container>
    </section>
  );
};

export default TenYearsJourney;
