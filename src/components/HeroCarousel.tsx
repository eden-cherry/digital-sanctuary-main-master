import { useState, useEffect, useCallback } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import Congregation from "@/assets/Congregation_2.jpg";
import Pee_3 from "@/assets/Pee_3.jpg";
import Prayer_Walk from "@/assets/Prayer_Walk.jpg";
import Jean_Sunday from "@/assets/Jean_Sunday.jpg";
import myChurchVideo from "@/assets/myChurchVideo.mp4";
import Preaching_Pee from "@/assets/Preaching_Pee.jpg";
import Salvation_Prayer from "@/assets/Salvation_Prayer.jpg"
import Daddy_GO_1 from "@/assets/Daddy_GO_1.jpg";
type Slide =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; alt: string };

const slides: Slide[] = [
  { type: "image", src: Daddy_GO_1, alt: "Daddy" },
  { type: "image", src: Congregation, alt: "Congregation" },
  { type: "video", src: myChurchVideo, alt: "Church worship video" },
  { type: "image", src: Pee_3, alt: "Pee_3" },
  { type: "image", src: Prayer_Walk, alt: "Prayer walk" },
  { type: "image", src: Jean_Sunday, alt: "Jean Sunday" },
  { type: "image", src: Preaching_Pee, alt: "Preaching Pee" },
  { type: "image",src: Salvation_Prayer, alt: "Salvation_Prayers" },

];

const scriptures = [
  { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  { text: "For God so loved the world, that He gave His only begotten Son, that whosoever believeth in Him should not perish, but have everlasting life.", ref: "John 3:16" },
  { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13" },
  { text: "Trust in the Lord with all thine heart; and lean not unto thine own understanding.", ref: "Proverbs 3:5" },
  { text: "The Lord is my light and my salvation; whom shall I fear?", ref: "Psalm 27:1" },
  { text: "Be strong and of a good courage; be not afraid, for the Lord thy God is with thee.", ref: "Joshua 1:9" },
];

const slideVariants = {
  enter: { opacity: 0, scale: 1.1 },
  center: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: "easeOut" as const } },
  exit: { opacity: 0, scale: 1.05, transition: { duration: 1, ease: "easeIn" as const } },
};

const scriptureVariants = {
  enter: { opacity: 0, y: 30 },
  center: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const, delay: 0.3 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeIn" as const } },
};

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentScripture, setCurrentScripture] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-rotate slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Auto-rotate scriptures
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScripture((prev) => (prev + 1) % scriptures.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          {slides[currentSlide].type === "video" ? (
            <video
              key={slides[currentSlide].src}
              src={slides[currentSlide].src}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={slides[currentSlide].src}
              alt={slides[currentSlide].alt}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/70 to-secondary/90" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 container-church mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-foreground/80 text-sm sm:text-base font-medium tracking-widest uppercase mb-6"
          >
            Welcome to RCCGTFV — The Redeemed Christian Church of God
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-8"
          >
            A Place of{" "}
            <span className="italic text-primary">Faith</span>,{" "}
            <span className="italic text-primary">Hope</span> &{" "}
            <span className="italic text-primary">Love</span>
          </motion.h1>

          {/* Animated Scripture */}
          <div className="h-24 sm:h-20 flex items-center justify-center mb-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScripture}
                variants={scriptureVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <p className="text-primary-foreground/90 text-lg sm:text-xl italic max-w-2xl mx-auto leading-relaxed font-display">
                  "{scriptures[currentScripture].text}"
                </p>
                <p className="text-accent font-semibold text-sm mt-2 tracking-wide">
                  — {scriptures[currentScripture].ref}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/about">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Join Us This Sunday
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/sermons">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary-foreground/30 text-primary hover:bg-primary-foreground/10 text-lg px-8 py-6 rounded-full transition-all duration-300"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Sermons
              </Button>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Slide Navigation Arrows */}
      {/* Mobile-only transparent tap zones on the left/right edges (still active) */}
      <div
        className="sm:hidden absolute inset-y-0 left-0 w-1/4 z-20 cursor-pointer"
        onClick={prevSlide}
        role="button"
        tabIndex={0}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") prevSlide();
        }}
        aria-label="Previous slide"
      />
      <div
        className="sm:hidden absolute inset-y-0 right-0 w-1/4 z-20 cursor-pointer"
        onClick={nextSlide}
        role="button"
        tabIndex={0}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") nextSlide();
        }}
        aria-label="Next slide"
      />

      {/* Desktop visible arrow buttons (hidden on small screens) */}
      <button
        onClick={prevSlide}
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-secondary/50 backdrop-blur-sm items-center justify-center text-primary-foreground/80 hover:bg-secondary/70 hover:text-primary-foreground transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-secondary/50 backdrop-blur-sm items-center justify-center text-primary-foreground/80 hover:bg-secondary/70 hover:text-primary-foreground transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>


      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-float z-20">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full mt-1 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
