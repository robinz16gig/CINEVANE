"use client";

import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

export interface ParallaxProductItem {
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  standout: string;
  contested: string;
}

export const HeroParallax = ({
  products,
  onSelectFilm,
}: {
  products: ParallaxProductItem[];
  onSelectFilm?: (filmId: string) => void;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 180]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -180]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.25], [8, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.55, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.25], [4, 0]),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="py-20 md:py-28 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          opacity,
        }}
        className="mt-8"
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 mb-8 px-6">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.id}
              onSelect={onSelectFilm}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row space-x-6 px-6">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.id}
              onSelect={onSelectFilm}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="max-w-6xl relative mx-auto py-6 px-6 w-full">
      <p className="text-white/40 text-sm tracking-widest uppercase mb-3">
        10-Film Craft Contrast Archive
      </p>
      <h2 className="text-3xl md:text-6xl font-bold text-white tracking-tight">
        Where Single Scores Fail,{" "}
        <span className="font-instrument italic font-normal text-amber-300">
          Craft Signals
        </span>{" "}
        Speak.
      </h2>
      <p className="max-w-2xl text-sm md:text-base mt-4 text-white/65 leading-relaxed">
        Every film below demonstrates high craft variance—where towering 5.0 / 5.0
        achievements in cinematography, sound design, or editing coexist with
        contested screenplay or pacing trade-offs. Click any film to load its
        full 11-craft scorecard.
      </p>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
  onSelect,
}: {
  product: ParallaxProductItem;
  translate: MotionValue<number>;
  onSelect?: (filmId: string) => void;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -10,
      }}
      key={product.id}
      className="group/product h-72 w-[19rem] md:w-[23rem] relative shrink-0 rounded-2xl overflow-hidden border border-white/10 liquid-glass"
    >
      <button
        type="button"
        onClick={() => onSelect?.(product.id)}
        aria-label={`Open ${product.title} 11-craft scorecard`}
        className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          referrerPolicy="no-referrer"
          className="object-cover object-center absolute h-full w-full inset-0 group-hover/product:scale-105 transition-transform duration-500"
          alt={product.title}
        />
        <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-black/95 via-black/50 to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="text-xs font-mono tabular-nums text-amber-300 mb-1">
            {product.standout}
          </div>
          <h3 className="font-semibold text-lg tracking-tight">
            {product.title}
          </h3>
          <div className="text-xs text-white/65 mt-0.5">{product.contested}</div>
        </div>
      </button>
    </motion.div>
  );
};
