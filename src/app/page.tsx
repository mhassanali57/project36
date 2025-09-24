// app/spotify/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "spotify",
  title: "Spotify — Hassan",
  heroTitle: "Music for Everyone",
  heroSubtitle: "Millions of songs. Hassle-free. Powered by Hassan.",
  heroImage:
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1600&q=80",
  playlists: [
    {
      title: "Top Hits",
      desc: "Daily mix curated by Hassan",
      img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Chill Vibes",
      desc: "Relax & enjoy the moment",
      img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Workout",
      desc: "Energy boosting tracks",
      img: "https://images.unsplash.com/photo-1573497019953-7925fc0ac17c?auto=format&fit=crop&w=800&q=80"
    }
  ]
};

const Header: React.FC = () => (
  <header className="bg-black text-white sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-green-500">Spotify</h1>
      <nav className="hidden md:flex gap-6 text-sm">
        <a href="#">Premium</a>
        <a href="#">Support</a>
        <a href="#">Download</a>
        <a href="#">Sign up</a>
        <a href="#">Log in</a>
      </nav>
      <button className="md:hidden px-3 py-2 border rounded">☰</button>
    </div>
  </header>
);

const Hero: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="bg-gradient-to-b from-green-600 to-black text-white text-center">
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="text-5xl font-bold">{config.heroTitle}</h2>
      <p className="mt-4 text-lg">{config.heroSubtitle}</p>
      <div className="mt-6">
        <button className="px-6 py-3 bg-green-500 rounded-full font-medium text-black hover:bg-green-400">
          Get Spotify Free
        </button>
      </div>
      <div className="mt-10">
        <img
          src={config.heroImage}
          alt="Spotify Hero"
          className="mx-auto rounded-lg shadow-2xl"
        />
      </div>
    </div>
  </section>
);

const PlaylistCard: React.FC<{ title: string; desc: string; img: string }> = ({
  title,
  desc,
  img
}) => (
  <div className="bg-gray-900 text-white rounded-lg overflow-hidden shadow hover:scale-105 transition">
    <img src={img} alt={title} className="w-full h-48 object-cover" />
    <div className="p-4">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  </div>
);

const Playlists: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="bg-black py-16">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-white mb-8">Made for Hassan</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {config.playlists.map((pl, i) => (
          <PlaylistCard key={i} {...pl} />
        ))}
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-black text-gray-400">
    <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between">
      <p>© {new Date().getFullYear()} Spotify Clone — Hassan</p>
      <div className="flex gap-4">
        <a href="#">Legal</a>
        <a href="#">Privacy</a>
        <a href="#">Cookies</a>
      </div>
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero config={config} />
      <Playlists config={config} />
      <Footer />
    </div>
  );
}
