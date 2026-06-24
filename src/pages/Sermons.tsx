import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, Calendar, Clock, Search, Radio, Headphones, Video, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { sermons } from "@/data/sermons";

const Sermons = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...new Set(sermons.map((sermon) => sermon.category))],
    [],
  );

  const filteredSermons = sermons.filter((sermon) => {
    const matchesCategory = activeCategory === "All" || sermon.category === activeCategory;
    const matchesSearch = sermon.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleSermons = filteredSermons.slice(0, 6);
  const featuredSermon = sermons[0];

  return (
    <div>
      <section className="relative pt-52 pb-20 gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-foreground/70 font-semibold tracking-widest uppercase text-sm mb-4">
            The Word of God
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Sermons & Messages
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Watch, listen, or join live as we explore God&apos;s Word together.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <ScrollReveal>
              <div className="glass-card rounded-3xl p-8 text-center hover-lift group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <Video className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">Video Sermons</h3>
                <p className="text-muted-foreground mb-8">
                  Watch our sermons online for the full visual teaching experience.
                </p>
                <div className="space-y-3">
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Watch on YouTube
                  </a>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full border-2 border-primary text-primary font-semibold py-3 rounded-xl hover:bg-primary/10 transition-colors"
                  >
                    Watch on Facebook
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="glass-card rounded-3xl p-8 text-center hover-lift group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <Headphones className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">Audio Sermons</h3>
                <p className="text-muted-foreground mb-8">
                  Listen to sermon audio while commuting, working, or during prayer walks.
                </p>
                <div>
                  <a
                    href={featuredSermon.audioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Listen Now
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="glass-card rounded-3xl p-8 text-center hover-lift group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <Radio className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors animate-pulse" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">Live Stream</h3>
                <p className="text-muted-foreground mb-8">
                  Join us live during service times and worship with us from anywhere.
                </p>
                <div className="space-y-3">
                  <a
                    href="https://www.youtube.com/live"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    YouTube Live
                  </a>
                  <a
                    href="https://www.facebook.com/live"
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full border-2 border-primary text-primary font-semibold py-3 rounded-xl hover:bg-primary/10 transition-colors"
                  >
                    Facebook Live
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-primary/10 to-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-6 text-center">
              Latest Message
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left">
              <Link
                to={`/sermon/${featuredSermon.id}`}
                className="relative block rounded-3xl overflow-hidden shadow-2xl group"
                style={{ aspectRatio: "16/9" }}
              >
                <img
                  src={featuredSermon.thumbnail}
                  alt={featuredSermon.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-2xl transition-all group-hover:scale-110">
                    <Play className="h-10 w-10 text-primary-foreground ml-1" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <span className="inline-block bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 rounded-full mb-6">
                  Sunday Infinite Streams
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 leading-tight">
                  {featuredSermon.title}
                </h2>
                <p className="text-muted-foreground text-lg mb-6">{featuredSermon.pastor}</p>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {featuredSermon.description}
                </p>
                <Link
                  to={`/sermon/${featuredSermon.id}`}
                  className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-xl hover:bg-primary/90 transition-colors"
                >
                  Watch & Listen
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="mb-8">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-8">
                All Sermons
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="max-w-2xl mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search sermons..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleSermons.map((sermon, i) => (
              <ScrollReveal key={sermon.id} delay={i * 100}>
                <Link
                  to={`/sermon/${sermon.id}`}
                  className="glass-card rounded-2xl overflow-hidden hover-lift group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={sermon.thumbnail}
                      alt={sermon.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-secondary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-7 w-7 text-primary-foreground ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                        {sermon.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {sermon.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{sermon.pastor}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-primary" />
                        {sermon.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-primary" />
                        {sermon.duration}
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {filteredSermons.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No sermons found matching your criteria.</p>
            </div>
          )}

          {filteredSermons.length > 6 && (
            <ScrollReveal>
              <div className="text-center mt-12">
                <Link to="/more-sermons">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 transition-all duration-300"
                  >
                    Load More Sermons
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </div>
  );
};

export default Sermons;
