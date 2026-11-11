import { useRef, useState } from "react";
import type { PointerEvent } from "react";

import ijNews1 from "../assets/ijNews1.jpeg";
import ijNews2 from "../assets/ijNews2.jpg";
import ijNews3 from "../assets/ijNews3.jpeg";

interface Story {
  id: number;
  image: string;
  name: string;
}

interface VideoStory {
  id: number;
  title: string;
  description: string;
  src: string;
}

const stories: Story[] = [
  {
    id: 1,
    image: ijNews1,
    name: "Success Story 01",
  },
  {
    id: 2,
    image: ijNews2,
    name: "Success Story 02",
  },
  {
    id: 3,
    image: ijNews3,
    name: "Success Story 03",
  },
];

const videos: VideoStory[] = [
  {
    id: 1,
    title: "Client Success Story",
    description: "Discover how we helped a brand grow.",
    src: "https://www.facebook.com/watch/?v=512827403870907",
  },
  {
    id: 2,
    title: "Business Growth Story",
    description: "Turning ideas into meaningful results.",
    src: "https://www.facebook.com/watch/?v=1324231161442430",
  },
];

const getFacebookEmbedUrl = (url: string) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    url
  )}&show_text=0&width=1280`;

export default function SuccessStories() {
  const [activeIndex, setActiveIndex] = useState<number>(1);

  const startX = useRef<number>(0);
  const dragging = useRef<boolean>(false);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    dragging.current = true;

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;

    const difference = e.clientX - startX.current;

    if (difference < -40) {
      setActiveIndex((prev) => (prev + 1) % stories.length);
    } else if (difference > 40) {
      setActiveIndex(
        (prev) => (prev - 1 + stories.length) % stories.length
      );
    }

    dragging.current = false;
  };

  const handlePointerCancel = () => {
    dragging.current = false;
  };

  return (
    <section className="w-full overflow-hidden bg-[#F9FAFB] px-5 py-20 sm:px-8 lg:px-16">

      {/* Section Heading */}
      <div className="mx-auto mb-14 max-w-7xl text-center">
        

        <h2 className="text-4xl font-black uppercase tracking-tight text-[#D2223E] sm:text-5xl lg:text-6xl">
          Success <span className="text-[#223752]">Stories</span>
        </h2>

        
      </div>

      {/* Portrait Carousel */}
      <div
        className="mx-auto max-w-6xl select-none touch-pan-y cursor-grab active:cursor-grabbing sm:touch-auto"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        
        <div className="relative mx-auto w-full max-w-[420px] sm:grid sm:h-auto sm:max-w-none sm:grid-cols-3 sm:items-center sm:gap-6 lg:gap-10">


          {[-1, 0, 1].map((offset) => {
            const index =
              (activeIndex + offset + stories.length) % stories.length;

            const story = stories[index];
            const isActive = offset === 0;

            return (
              
              <div
                  key={story.id}
                  className={`relative mx-auto w-full max-w-[420px] overflow-hidden transition-all duration-500 ease-out sm:max-w-none
                    ${
                      isActive
                        ? "z-10 scale-100 opacity-100 shadow-2xl sm:scale-105"
                        : "hidden sm:block sm:scale-90 sm:opacity-65"
                    }
                    hover:opacity-100 sm:hover:scale-105`}
                >

                <img
                  src={story.image}
                  alt={story.name}
                  draggable={false}
                  className="aspect-[2/3] w-full object-cover sm:aspect-[9/14]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                
              </div>
            );
          })}

        </div>
      </div>
      
      
    
          {/* Mobile swipe indicator */}
          <div className="mt-5 flex flex-col items-center gap-3 lg:hidden">
            
            <div className="flex items-center justify-center gap-2">
              {stories.map((story, index) => (
                <span
                  key={story.id}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-6 bg-[#D2223E]"
                      : "w-2 bg-[#223752]/30"
                  }`}
                />
              ))}
            </div>
          </div>



      

      {/* Video Stories */}
        <div className="mx-auto mt-30 lg:mt-24 max-w-7xl">

        <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
            <h3 className="text-2xl font-black uppercase text-[#223752] lg:text-4xl">
                Stories in <span className="text-[#D2223E]">Motion.</span>
            </h3>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

            {videos.map((video) => (
            <div key={video.id} className="group">

                <div className="overflow-hidden rounded-2xl bg-[#223752] shadow-lg">

                <iframe
                    src={getFacebookEmbedUrl(video.src)}
                    title={video.title}
                    className="aspect-video w-full"
                    style={{ border: "none" }}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                />

                </div>

            </div>
            ))}

        </div>
        </div>

    </section>
  );
}