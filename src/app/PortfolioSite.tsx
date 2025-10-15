"use client";
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- ダミー作品（あとで差し替え）---
const PROJECTS = [
  {
    id: "pv-01",
    title: "Sample Teaser",
    role: "Direction / Edit",
    year: "2025",
    tags: ["PV", "Action"],
    thumbnail:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "短尺のインパクト重視サンプル。",
  },
  {
    id: "pv-02",
    title: "Sample Gameplay",
    role: "Camera / Level",
    year: "2024",
    tags: ["Gameplay"],
    thumbnail:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=80&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/oHg5SJYRHA0",
    description: "テンポ重視のゲームプレイ例。",
  },
];

const TAGS = ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))];

function Badge({ label, active, onClick }: { label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full border text-sm transition hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        active ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white" : "border-gray-300 dark:border-gray-700"
      }`}
    >
      {label}
    </button>
  );
}

function Lightbox({
  open,
  onClose,
  project,
}: {
  open: boolean;
  onClose: () => void;
  project: (typeof PROJECTS)[number] | null;
}) {
  return (
    <AnimatePresence>
      {open && project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
          >
            <iframe
              className="w-full h-full"
              src={project.videoUrl}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function PortfolioSite() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const [active, setActive] = useState<(typeof PROJECTS)[number] | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const hitTag = tag === "All" || p.tags.includes(tag);
      const hitQuery = !q || [p.title, p.role, p.description, p.year, p.tags.join(" ")].join(" ").toLowerCase().includes(q);
      return hitTag && hitQuery;
    });
  }, [query, tag]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-neutral-950/70 border-b border-black/5 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-400" />
          <div className="font-semibold tracking-tight">Game Video Portfolio</div>
          <div className="ml-auto flex items-center gap-2">
            <a href="#contact" className="text-sm hover:underline">Contact</a>
            <a href="#works" className="text-sm hover:underline">Works</a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-14 pb-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            簡単・美速に見せる <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-sky-400">ゲーム映像</span> ポートフォリオ
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-600 dark:text-neutral-300">
            クリップを一箇所に。タグ・検索で探せて、その場で再生。
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {TAGS.map((t) => (
              <Badge key={t} label={t} active={t === tag} onClick={() => setTag(t)} />
            ))}
          </div>

          <div className="mt-4">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワード（例：PV / Gameplay / 2025）"
              className="w-full md:w-2/3 lg:w-1/2 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-neutral-900 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </motion.div>
      </section>

      <section id="works" className="max-w-6xl mx-auto px-4 pb-20">
        {filtered.length === 0 ? (
          <p className="text-gray-500">該当する作品がありません。</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 shadow-sm hover:shadow-md"
              >
                <button
                  className="relative block w-full aspect-video overflow-hidden"
                  onClick={() => { setActive(p); setOpen(true); }}
                >
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                <div className="p-4">
                  <h3 className="font-semibold leading-tight">{p.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1">
                    {p.role} ・ {p.year}
                  </p>
                  <p className="mt-2 text-sm text-gray-600 dark:text-neutral-300 line-clamp-2">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <section id="contact" className="border-t border-black/5 dark:border-white/10 bg-gradient-to-b from-gray-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">お問い合わせ</h2>
          <p className="mt-2 text-gray-600 dark:text-neutral-300">コラボ・案件のご相談は下記から。</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <a className="rounded-2xl border border-black/5 dark:border-white/10 p-4 hover:shadow-md transition" href="mailto:your.name@example.com">
              <div className="font-semibold">Email</div>
              <div className="text-sm text-gray-600 dark:text-neutral-300">your.name@example.com</div>
            </a>
            <a className="rounded-2xl border border-black/5 dark:border-white/10 p-4 hover:shadow-md transition" href="https://www.youtube.com/@yourchannel" target="_blank">
              <div className="font-semibold">YouTube</div>
              <div className="text-sm text-gray-600 dark:text-neutral-300">@yourchannel</div>
            </a>
            <a className="rounded-2xl border border-black/5 dark:border-white/10 p-4 hover:shadow-md transition" href="https://www.instagram.com/yourname" target="_blank">
              <div className="font-semibold">Instagram</div>
              <div className="text-sm text-gray-600 dark:text-neutral-300">@yourname</div>
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-gray-500 dark:text-neutral-400">
        © {new Date().getFullYear()} Portfolio.
      </footer>

      <Lightbox open={open} onClose={() => setOpen(false)} project={active} />
    </div>
  );
}
