"use client";

import { useState } from "react";

type Project = {
  title: string;
  category: "fruit" | "home";
  image: string;
  size: "tall" | "wide" | "small";
};

const projects: Project[] = [
  {
    title: "Grapes Garden",
    category: "fruit",
    image: "https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=600&h=400&fit=crop&q=80",
    size: "small",
  },
  {
    title: "Grapes Garden",
    category: "fruit",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&h=400&fit=crop&q=80",
    size: "small",
  },
  {
    title: "Vegetables",
    category: "fruit",
    image: "https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?w=600&h=400&fit=crop&q=80",
    size: "small",
  },
  {
    title: "Home Garden",
    category: "home",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop&q=80",
    size: "small",
  },
  {
    title: "Plants Seed",
    category: "fruit",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&h=600&fit=crop&q=80",
    size: "tall",
  },
  {
    title: "Strawberry",
    category: "fruit",
    image: "https://images.unsplash.com/photo-1543158266-0066955047b1?w=600&h=400&fit=crop&q=80",
    size: "small",
  },
  {
    title: "Farming",
    category: "home",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=600&fit=crop&q=80",
    size: "tall",
  },
  {
    title: "Garden Vegetables",
    category: "fruit",
    image: "https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?w=600&h=400&fit=crop&q=80",
    size: "small",
  },
  {
    title: "Watering",
    category: "home",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop&q=80",
    size: "tall",
  },
];

type Filter = "all" | "fruit" | "home";

export default function V1Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <h2 className="text-center text-4xl font-bold tracking-tight md:text-5xl">
          Our <span className="text-[#1e8a3e]">Project</span>
        </h2>

        {/* Filter pills */}
        <div className="mx-auto mt-8 inline-flex w-full justify-center gap-1 rounded-full bg-[#e8f5ec] p-1">
          <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
            All
          </FilterButton>
          <FilterButton active={filter === "fruit"} onClick={() => setFilter("fruit")}>
            Fruit &amp; Veg
          </FilterButton>
          <FilterButton active={filter === "home"} onClick={() => setFilter("home")}>
            Home Garden
          </FilterButton>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {visible.map((p, i) => (
            <div
              key={`${p.title}-${i}`}
              className={`group relative overflow-hidden rounded-2xl ${
                p.size === "tall" ? "row-span-2" : ""
              }`}
            >
              <img
                src={p.image}
                alt={p.title}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  p.size === "tall" ? "h-[420px]" : "h-[200px]"
                }`}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-sm font-semibold text-white">{p.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="rounded-md bg-[#1e8a3e] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176d31]">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}

function FilterButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
        active ? "bg-[#1e8a3e] text-white" : "text-[#1a1a1a]/70 hover:text-[#1e8a3e]"
      }`}
    >
      {children}
    </button>
  );
}
