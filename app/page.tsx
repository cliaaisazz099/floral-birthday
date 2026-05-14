"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fdf6f0] flex items-center justify-center px-6">

      {/* Blur Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-rose-100 rounded-full blur-3xl opacity-30" />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 text-center max-w-2xl"
      >

        <p className="uppercase tracking-[0.3em] text-sm text-[#b08968] mb-4">
          for someone special
        </p>

        <h1 className="text-5xl md:text-7xl leading-tight text-[#7a5c58] mb-8">
          A little something made with love.
        </h1>

        <p className="text-[#9c7c6b] text-lg leading-relaxed mb-10">
          Just a tiny space filled with warm wishes,
          sweet memories, and a little surprise 🌸
        </p>

        <Link href="/letter">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full bg-[#d8b4a0] text-white text-lg shadow-lg hover:bg-[#c89f8a] transition duration-300"
          >
            Open Letter 🌸
          </motion.button>
        </Link>

      </motion.div>
    </main>
  );
}