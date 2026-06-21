"use client";

import Navbar from "@/src/app/(Landing-Page)/NavBar";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import Footer from "@/src/components/Footer";
import { cn } from "../../lib/utils";

const teamMembers = [
  {
    name: "Palla Teja Sri",
    role: "Frontend Developer",
    description:
      "Builds responsive interfaces and creates user-friendly experiences for the platform.",
    image: "/Photos/Tejasri.jpeg",
  },
  {
    name: "Palukuri Mounica",
    role: "UI/UX Designer",
    description:
      "Designs intuitive layouts and enhances the overall user experience.",
    image: "/Photos/Mounica.jpeg",
  },
  {
    name: "P.N. Jagruthi",
    role: "AI Skill Extraction Developer",
    description:
      "Works on extracting skills and candidate information from resumes using AI.",
    image: "/Photos/Jagruthi.jpeg",
  },
  {
    name: "Keerthi Lathika Yeluri",
    role: "Database Developer",
    description:
      "Manages database design, storage, and efficient data retrieval.",
    image: "/Photos/Keerthi.jpeg",
  },
  {
    name: "Dasari Lavanya",
    role: "AI Job Matching Developer",
    description:
      "Develops intelligent matching between resumes and job requirements.",
    image: "/Photos/Lavanya.jpeg",
  },
  {
    name: "Mourya Tandasa",
    role: "Backend Developer (FastAPI)",
    description:
      "Builds APIs and backend services required for the application.",
    image: "/Photos/Mourya.jpeg",
  },
];

const repeatedMembers = Array(10).fill(teamMembers).flat();

export default function AboutUs() {
  const controls = useAnimation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const startScroll = async () => {
      await controls.start({
        x: ["0%", "-100%"],
        transition: {
          ease: "linear",
          duration: 200,
          repeat: Infinity,
        },
      });
    };

    if (!isPaused) {
      startScroll();
    } else {
      controls.stop();
    }
  }, [isPaused, controls]);

  const nextSlide = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  const prevSlide = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      <div className={cn('min-h-screen', 'bg-[#eceeed]', 'text-gray-900', 'dark:bg-[#121212]', 'dark:text-white', 'flex', 'flex-col', 'items-center', 'justify-center', 'p-10', 'mt-12')}>

        <h1 className={cn('text-5xl', 'md:text-6xl', 'font-bold', 'mb-4', 'text-center')}>
          Meet Our Team
        </h1>

        <p className={cn('text-gray-600', 'dark:text-gray-400', 'text-center', 'mb-10', 'max-w-4xl', 'text-lg', 'md:text-xl')}>
          Our team collaborated to build the AI Resume Screening & Job Matching Portal.
        </p>

        <div className={cn('relative', 'w-full', 'max-w-7xl', 'flex', 'items-center', 'justify-center', 'mt-8')}>

          <button
            onClick={prevSlide}
            className={cn('absolute', 'left-[-60px]', 'top-1/2', '-translate-y-1/2', 'p-3', 'bg-gray-300', 'rounded-full', 'hover:bg-gray-400', 'z-10')}
          >
            ←
          </button>

          <div
            ref={scrollRef}
            className={cn('overflow-hidden', 'flex', 'w-full')}
          >
            <motion.div
              animate={controls}
              className={cn('flex', 'space-x-6', 'min-w-max')}
            >
              {repeatedMembers.map((member, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className={cn('bg-white', 'dark:bg-[#2a2a2a]', 'shadow-xl', 'p-6', 'rounded-2xl', 'w-80', 'h-80', 'text-center', 'hover:scale-105', 'transition', 'duration-300')}
                >
                  <div className={cn('w-24', 'h-24', 'mx-auto', 'mb-4', 'rounded-full', 'border-4', 'border-gray-300', 'overflow-hidden')}>
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={96}
                      height={96}
                      className={cn('object-cover', 'w-full', 'h-full')}
                    />
                  </div>

                  <h2 className={cn('text-xl', 'font-semibold')}>
                    {member.name}
                  </h2>

                  <p className={cn('text-green-700', 'font-medium')}>
                    {member.role}
                  </p>

                  <p className={cn('mt-3', 'text-gray-600', 'dark:text-gray-300')}>
                    {member.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <button
            onClick={nextSlide}
            className={cn('absolute', 'right-[-60px]', 'top-1/2', '-translate-y-1/2', 'p-3', 'bg-gray-300', 'rounded-full', 'hover:bg-gray-400', 'z-10')}
          >
            →
          </button>

        </div>
      </div>

      <Footer />
    </>
  );
}