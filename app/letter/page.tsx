"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function LetterPage() {

  const photos = [
    "/photos/1.jpg",
    "/photos/2.jpg",
    "/photos/3.jpg",
    "/photos/4.jpg",
    "/photos/5.jpg",
  ];

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;

      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked");
      });
    }
  }, []);

  return (
    <main className="relative min-h-screen bg-[#fdf6f0] flex items-center justify-center px-4 md:px-6 py-8 md:py-10 overflow-hidden">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-rose-100 rounded-full blur-3xl opacity-30" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="
          relative z-10
          w-full max-w-6xl
          bg-white/60 backdrop-blur-xl
          rounded-[35px] md:rounded-[50px]
          shadow-2xl border border-white/40
          p-6 md:p-12 lg:p-20
        "
      >

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left Side */}
          <div className="order-2 lg:order-1">

            <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#b08968] mb-4 md:mb-5">
              birthday letter
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl text-[#7a5c58] leading-tight mb-6 md:mb-8">
              Happy Birthday 🤍
            </h1>

            <div className="space-y-4 md:space-y-5 text-[#6f5b52] text-base md:text-lg leading-8 md:leading-9">

              <p>
                Thank you for being one of the softest
                and brightest parts of life.
              </p>

              <p>
                Thank you for every laugh,
                every random conversation,
                and every little moment that somehow
                became a beautiful memory.
              </p>

              <p>
                I hope this year brings you more happiness,
                more peace, and more reasons to genuinely smile.
              </p>

              <p>
                You deserve beautiful things,
                beautiful days, and people who care about you sincerely 🌸
              </p>

            </div>

          </div>

          {/* Right Side */}
          <div className="order-1 lg:order-2 relative h-[420px] md:h-[500px] overflow-hidden rounded-[30px] md:rounded-[35px]">

            {/* Top Fade */}
            <div className="absolute top-0 left-0 w-full h-20 md:h-24 bg-gradient-to-b from-[#fdf6f0] to-transparent z-20" />

            {/* Bottom Fade */}
            <div className="absolute bottom-0 left-0 w-full h-20 md:h-24 bg-gradient-to-t from-[#fdf6f0] to-transparent z-20" />

            <motion.div
              animate={{ y: ["0%", "-50%"] }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex flex-col gap-4 md:gap-6"
            >

              {[...photos, ...photos].map((photo, index) => (
                <div
                  key={index}
                  className="w-full h-[220px] md:h-[260px] rounded-[24px] md:rounded-[30px] overflow-hidden shadow-xl"
                >
                  <img
                    src={photo}
                    alt="memory"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}

            </motion.div>

          </div>

        </div>

      </motion.div>

      {/* Music */}
      <audio ref={audioRef} loop>
        <source src="/music/song.mp3" type="audio/mpeg" />
      </audio>

    </main>
  );
}