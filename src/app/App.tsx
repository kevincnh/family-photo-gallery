import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Heart, Camera, Users } from "lucide-react";

const CLAN_NAME = "The Harrington Clan";
const YEARS_APART = 47;

const DECADES = ["All", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

interface Photo {
  id: number;
  src: string;
  caption: string;
  year: string;
  decade: string;
  members: string;
  featured?: boolean;
}

const PHOTOS: Photo[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1611516818236-8faa056fb659?w=1000&h=700&fit=crop&auto=format",
    caption: "The First Grand Reunion",
    year: "1968",
    decade: "1960s",
    members: "42 members present",
    featured: true,
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1609260840244-22b52bfc6664?w=700&h=520&fit=crop&auto=format",
    caption: "Sunday Dinner on the Farm",
    year: "1975",
    decade: "1970s",
    members: "27 members",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1655070748916-75871ab03c87?w=700&h=900&fit=crop&auto=format",
    caption: "The Meadow Games",
    year: "1983",
    decade: "1980s",
    members: "35 members",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1762315318961-e129b19f8bb7?w=700&h=900&fit=crop&auto=format",
    caption: "Christmas at Grandma Rose's",
    year: "1991",
    decade: "1990s",
    members: "19 members",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1706200637521-b446bd05df0d?w=1000&h=560&fit=crop&auto=format",
    caption: "Hands Across Generations",
    year: "2003",
    decade: "2000s",
    members: "54 members",
    featured: true,
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1689782243186-ac0da84bb1ff?w=700&h=500&fit=crop&auto=format",
    caption: "Cousins Reunited",
    year: "2011",
    decade: "2010s",
    members: "12 cousins",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1682405206422-fff43c8d687f?w=700&h=800&fit=crop&auto=format",
    caption: "Grandpa Earl's 90th Birthday",
    year: "2015",
    decade: "2010s",
    members: "61 members",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1609253932702-796cbf3d3171?w=1000&h=680&fit=crop&auto=format",
    caption: "The Long-Awaited Reunion",
    year: "2024",
    decade: "2020s",
    members: "78 members",
    featured: true,
  },
];

const TIMELINE = [
  { year: "1968", event: "First grand reunion. Patriarch Edmund Harrington calls the whole family home.", count: 42 },
  { year: "1975", event: "Vermont farm gathering. Three new babies welcomed into the clan.", count: 27 },
  { year: "1983", event: "Meadow picnic and games — the legendary tug-of-war begins its tradition.", count: 35 },
  { year: "1991", event: "Christmas at Grandma Rose's. Warmest winter the family ever had.", count: 19 },
  { year: "2003", event: "Golden anniversary of the clan name. Four generations under one roof.", count: 54 },
  { year: "2011", event: "The cousins' road trip — three states, two flat tires, one unforgettable summer.", count: 12 },
  { year: "2015", event: "Grandpa Earl turns 90. The whole world shows up.", count: 61 },
  { year: "2024", event: "After 47 years apart, the full clan reunites. 78 members. One family forever.", count: 78 },
];

export default function App() {
  const [activeDec, setActiveDec] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const filtered = activeDec === "All" ? PHOTOS : PHOTOS.filter(p => p.decade === activeDec);

  const currentIdx = lightbox !== null ? PHOTOS.findIndex(p => p.id === lightbox) : -1;
  const currentPhoto = currentIdx >= 0 ? PHOTOS[currentIdx] : null;

  function prevPhoto() {
    if (currentIdx > 0) setLightbox(PHOTOS[currentIdx - 1].id);
  }
  function nextPhoto() {
    if (currentIdx < PHOTOS.length - 1) setLightbox(PHOTOS[currentIdx + 1].id);
  }

  function toggleLike(id: number, e: React.MouseEvent) {
    e.stopPropagation();
    setLiked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-8 py-4 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="flex items-center gap-2">
          <Camera size={18} className="text-primary" />
          <span className="font-mono text-sm text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "'DM Mono', monospace" }}>
            Family Archive
          </span>
        </div>
        <span
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {CLAN_NAME}
        </span>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users size={15} />
          <span style={{ fontFamily: "'DM Mono', monospace" }}>78 members</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-0 relative overflow-hidden">
        {/* Decorative large text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span
            className="text-[22vw] font-black text-primary/5 leading-none whitespace-nowrap"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            FAMILY
          </span>
        </div>

        <div className="relative max-w-6xl mx-auto px-8">
          {/* Pre-title */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span
              className="text-xs tracking-[0.3em] uppercase text-primary font-medium"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Est. 1968 · Reunion 2024
            </span>
          </div>

          {/* Main heading */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-12">
            <div>
              <h1
                className="text-7xl lg:text-9xl font-black leading-[0.9] text-foreground mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The<br />
                <em className="text-primary not-italic">Harrington</em><br />
                Clan
              </h1>
            </div>
            <div className="lg:pb-4">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-sm">
                Across decades and distances, through births and losses, through winters long and summers golden —
                we have always been one family.
              </p>
              <div className="flex items-baseline gap-4">
                <span
                  className="text-7xl font-black text-accent leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {YEARS_APART}
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">years apart.</div>
                  <div className="text-sm text-muted-foreground">One reunion to remember.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero image strip */}
          <div className="relative h-72 md:h-96 lg:h-[480px] rounded-xl overflow-hidden bg-muted">
            <img
              src="https://images.unsplash.com/photo-1609253932702-796cbf3d3171?w=1400&h=600&fit=crop&auto=format"
              alt="The Harrington family reunion 2024"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/20 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <div
                className="text-xs tracking-widest uppercase mb-1 opacity-80"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                2024 · 78 members
              </div>
              <div
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The Long-Awaited Reunion
              </div>
            </div>
            <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-3 py-1.5 rounded text-xs font-bold tracking-widest uppercase"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              Latest
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 max-w-6xl mx-auto px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div
              className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Photo Archive
            </div>
            <h2
              className="text-4xl font-bold text-foreground"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Decades of Memories
            </h2>
          </div>
          {/* Decade filters */}
          <div className="flex flex-wrap gap-2">
            {DECADES.map(d => (
              <button
                key={d}
                onClick={() => setActiveDec(d)}
                className={`px-3 py-1.5 rounded text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                  activeDec === d
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-0">
          {filtered.map((photo) => (
            <div
              key={photo.id}
              className="break-inside-avoid mb-4 group relative cursor-pointer overflow-hidden rounded-lg bg-muted"
              onClick={() => setLightbox(photo.id)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ display: "block" }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-all duration-300 flex flex-col justify-end">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 p-4">
                  <div
                    className="text-xs text-white/70 tracking-widest uppercase mb-1"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {photo.year} · {photo.members}
                  </div>
                  <div
                    className="text-white font-semibold text-base leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {photo.caption}
                  </div>
                </div>
              </div>
              {/* Like button */}
              <button
                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1.5 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/40 cursor-pointer"
                onClick={(e) => toggleLike(photo.id, e)}
                aria-label="Like photo"
              >
                <Heart
                  size={14}
                  className={liked.has(photo.id) ? "text-red-400 fill-red-400" : "text-white"}
                />
              </button>
              {/* Year badge */}
              <div
                className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm text-foreground px-2 py-1 rounded text-xs font-medium"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {photo.year}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Camera size={32} className="mx-auto mb-4 opacity-40" />
            <p>No photos from the {activeDec} yet.</p>
          </div>
        )}
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-foreground text-background overflow-hidden">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-12 bg-accent" />
            <span
              className="text-xs tracking-[0.3em] uppercase text-accent"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Our History
            </span>
          </div>
          <h2
            className="text-4xl font-bold mb-12"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Through the Decades
          </h2>

          {/* Horizontal scroll timeline */}
          <div className="flex gap-0 overflow-x-auto pb-6" style={{ scrollbarWidth: "none" }}>
            {TIMELINE.map((item, i) => (
              <div key={item.year} className="flex-none w-56 relative pr-6">
                {/* Connector line */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-accent flex-none" />
                  {i < TIMELINE.length - 1 && (
                    <div className="flex-1 h-px bg-background/20" />
                  )}
                </div>
                <div
                  className="text-accent text-xl font-black mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.year}
                </div>
                <p className="text-sm text-background/70 leading-relaxed mb-3">{item.event}</p>
                <div
                  className="text-xs text-background/40"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {item.count} members
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 border-y border-border bg-card">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "78", label: "Family Members" },
              { value: "4", label: "Generations" },
              { value: "47", label: "Years Apart" },
              { value: "1968", label: "Year Founded" },
            ].map(stat => (
              <div key={stat.label}>
                <div
                  className="text-5xl font-black text-primary mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 max-w-4xl mx-auto px-8 text-center">
        <div
          className="text-6xl text-primary/30 leading-none mb-4 select-none"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          "
        </div>
        <blockquote
          className="text-3xl md:text-4xl font-bold italic text-foreground leading-snug mb-8"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          In family life, love is the oil that eases friction, the cement that binds closer together,
          and the music that brings harmony.
        </blockquote>
        <div
          className="text-sm text-muted-foreground tracking-widest uppercase"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          — Friedrich Nietzsche
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-10 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div
              className="text-xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {CLAN_NAME}
            </div>
            <div
              className="text-xs text-background/50 mt-1"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Est. 1968 · Family Archive
            </div>
          </div>
          <div className="flex items-center gap-2 text-background/50 text-sm">
            <Heart size={13} className="fill-accent text-accent" />
            <span>Made with love for the Harrington family · 2024</span>
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      {lightbox !== null && currentPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors cursor-pointer"
              onClick={() => setLightbox(null)}
            >
              <X size={24} />
            </button>

            {/* Image */}
            <div className="relative bg-foreground rounded-lg overflow-hidden">
              <img
                src={currentPhoto.src.replace(/w=\d+/, "w=1200").replace(/h=\d+/, "h=800")}
                alt={currentPhoto.caption}
                className="w-full max-h-[70vh] object-contain"
              />

              {/* Caption bar */}
              <div className="p-5 bg-foreground flex items-center justify-between">
                <div>
                  <div
                    className="text-white font-semibold text-lg"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {currentPhoto.caption}
                  </div>
                  <div
                    className="text-white/50 text-xs mt-1"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {currentPhoto.year} · {currentPhoto.members}
                  </div>
                </div>
                <button
                  onClick={(e) => toggleLike(currentPhoto.id, e)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Heart
                    size={20}
                    className={liked.has(currentPhoto.id) ? "text-red-400 fill-red-400" : "text-white/50"}
                  />
                </button>
              </div>
            </div>

            {/* Prev/Next */}
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white/60 hover:text-white disabled:opacity-20 disabled:cursor-default transition-colors cursor-pointer"
              onClick={prevPhoto}
              disabled={currentIdx === 0}
            >
              <ChevronLeft size={36} />
            </button>
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white/60 hover:text-white disabled:opacity-20 disabled:cursor-default transition-colors cursor-pointer"
              onClick={nextPhoto}
              disabled={currentIdx === PHOTOS.length - 1}
            >
              <ChevronRight size={36} />
            </button>

            {/* Counter */}
            <div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {currentIdx + 1} / {PHOTOS.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
