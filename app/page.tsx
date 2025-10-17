"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";


type Fact = {
  id: number;
  title: string;
  body: string;
  emoji?: string;
  category?: string;
};

const FACTS: Fact[] = [
  {
    id: 1,
    title: "Apples are related to roses",
    body: "Apples belong to the Rosaceae (rose) family — the same family as pears, peaches, cherries, and roses.",
    emoji: "🌹",
    category: "Botany",
  },
  {
    id: 2,
    title: "So many varieties",
    body: "There are over 7,500 cultivated apple varieties worldwide, each with unique taste, texture, and color.",
    emoji: "🍎",
    category: "Diversity",
  },
  {
    id: 3,
    title: "Apples float",
    body: "An apple is about 25% air — which is why apples float in water.",
    emoji: "🌊",
    category: "Fun",
  },
  {
    id: 4,
    title: "A healthy snack",
    body: "Apples are a good source of fiber and vitamin C. The saying 'an apple a day keeps the doctor away' reflects their nutritious reputation.",
    emoji: "💪",
    category: "Nutrition",
  },
  {
    id: 5,
    title: "Apples have history",
    body: "Wild apples originated in Central Asia (modern Kazakhstan). The famous 'Adam and Eve' apple myth likely comes from the fruit's historical symbolism.",
    emoji: "📜",
    category: "History",
  },
];

export default function AppleFunFacts(): JSX.Element {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | "All">("All");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(FACTS.map((f) => f.category || "Misc")));
    return ["All", ...cats];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACTS.filter((f) => {
      const matchesQ = !q || f.title.toLowerCase().includes(q) || f.body.toLowerCase().includes(q);
      const matchesCat = category === "All" || (f.category || "Misc") === category;
      return matchesQ && matchesCat;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Apple — Fun Facts</h1>
          <p className="mt-2 text-gray-600">Bite-sized facts about apples. Try searching or filter by category.</p>
        </header>

        <div className="flex flex-col md:flex-row gap-4 items-center mb-6">
          <label className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search facts — e.g. 'float', 'history', 'fiber'"
              className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-200"
              aria-label="Search apple facts"
            />
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-48 py-2 px-3 rounded-lg border border-gray-200 bg-white shadow-sm focus:outline-none"
            aria-label="Filter by category"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {filtered.map((fact) => (
            <motion.article
              key={fact.id}
              whileHover={{ translateY: -6 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 text-3xl">{fact.emoji ?? "🍏"}</div>
                <div>
                  <h2 className="font-semibold text-lg text-gray-900">{fact.title}</h2>
                  <p className="mt-1 text-gray-600 leading-relaxed text-sm">{fact.body}</p>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      onClick={() => navigator.clipboard?.writeText(`${fact.title} — ${fact.body}`)}
                      className="text-sm px-3 py-1 rounded-md border border-gray-200 hover:shadow-sm"
                    >
                      Copy
                    </button>

                    <button
                      onClick={() => alert(`Saved "${fact.title}" to your favorites (demo).`)}
                      className="text-sm px-3 py-1 rounded-md bg-green-50 border border-green-100 text-green-700"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-12">
              No facts match your search — try different keywords or select a different category.
            </div>
          )}
        </motion.section>

        <footer className="mt-8 text-sm text-gray-500">
          <p>
            Tip: Apples contain pectin, a natural fiber used as a gelling agent — that's part of why apple jams set so well.
          </p>
        </footer>
      </div>
    </div>
  );
}
