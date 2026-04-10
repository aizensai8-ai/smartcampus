"use client";
import React from "react";
import { motion } from "framer-motion";

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 bg-transparent pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div
                  className="w-full max-w-xs rounded-[1.75rem] border border-neutral-200/70 bg-card/80 p-8 shadow-[0_24px_70px_-46px_rgba(0,0,0,0.35)] backdrop-blur-sm dark:border-neutral-800 dark:bg-card"
                  key={i}
                >
                  <div className="text-[15px] leading-7 text-foreground/90">{text}</div>
                  <div className="flex items-center gap-2 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="flex flex-col">
                      <div className="font-medium tracking-tight leading-5">{name}</div>
                      <div className="leading-5 opacity-60 tracking-tight">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

export const testimonials = [
  {
    text: "The experience feels sharper than a normal shopping demo. Search, cart, checkout, and order tracking all connect in a way that feels like a real product.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Aarushi Mehta",
    role: "Early shopper",
  },
  {
    text: "What stood out first was how calm the interface feels. It looks cinematic, but the actual buying flow still stays clear and practical.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Rohan Verma",
    role: "Frequent buyer",
  },
  {
    text: "The support and order views make it feel trustworthy. I can tell where my order is, what address is selected, and what happens next.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Sana Qureshi",
    role: "Verified customer",
  },
  {
    text: "The product mix feels believable for real middle-class shoppers. It doesn’t look like random luxury filler or unrealistic discount spam.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Karan Singh",
    role: "Deal hunter",
  },
  {
    text: "I like that categories, delivery promises, and checkout trust signals all feel aligned. Nothing seems stitched in from a completely different design system.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Nitya Rao",
    role: "Mobile shopper",
  },
  {
    text: "The admin and storefront sides together make it easier to imagine this scaling beyond a prototype. That makes the whole idea more credible.",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Ishaan Kapoor",
    role: "Product reviewer",
  },
  {
    text: "It balances style and usability well. The hero is dramatic, but once you start shopping the interface still feels direct and easy to navigate.",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Faizan Ali",
    role: "Returning customer",
  },
  {
    text: "The cart, address, and order pages are the kind of practical screens that usually get skipped in demos, so seeing them here makes a difference.",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Diya Nair",
    role: "Careful shopper",
  },
  {
    text: "The brand feels more premium than a generic marketplace, but the pricing and product choices still feel accessible enough to be practical.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Arjun Bhatia",
    role: "Weekend browser",
  },
];
