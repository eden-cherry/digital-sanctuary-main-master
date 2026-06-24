import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star, Send, Heart, Share2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

interface Testimony {
  id: string;
  name: string;
  title: string;
  category: string;
  content: string;
  featured: boolean;
  likes: number;
}

const testimonies: Testimony[] = [
  {
    id: "1",
    name: "Sister Mary Okonkwo",
    title: "From Despair to Hope",
    category: "Healing",
    content:
      "I was battling a terminal illness when I came to this church. Through the prayers and support of this wonderful community, I experienced a miraculous recovery. My doctors were amazed, but I know it was God's grace working through this ministry.",
    featured: true,
    likes: 342,
  },
  {
    id: "2",
    name: "Brother James Adebayo",
    title: "Business Turnaround",
    category: "Provision",
    content:
      "My business was failing and I lost everything. When I surrendered to God and joined this church, everything began to change. Today, my business is thriving beyond what I ever imagined. God is faithful!",
    featured: true,
    likes: 298,
  },
  {
    id: "3",
    name: "Prophet Samuel Okoro",
    title: "Restored Family",
    category: "Family",
    content:
      "My marriage was on the brink of collapse. The pastoral counseling and intercession from this church saved my marriage and strengthened my family. We are now a testimony of God's love and restoration.",
    featured: false,
    likes: 267,
  },
  {
    id: "4",
    name: "Prophetess Grace Eze",
    title: "Released from Bondage",
    category: "Deliverance",
    content:
      "I was enslaved by addiction and demonic oppression. Through the power of intercession and the teaching of God's Word in this church, I was completely set free. Today I serve the Lord with joy and freedom.",
    featured: false,
    likes: 289,
  },
  {
    id: "5",
    name: "Bishop Chisom Nwankwo",
    title: "Career Breakthrough",
    category: "Career",
    content:
      "After years of job searching, I received an unexpected call from my dream company. The prayers and encouragement from the congregation strengthened my faith. God opened doors no one could shut!",
    featured: false,
    likes: 234,
  },
];

const categories = ["All", "Healing", "Provision", "Family", "Deliverance", "Career"];

const Testimony = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    category: "",
    content: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [likedTestimonies, setLikedTestimonies] = useState<Set<string>>(new Set());

  const filteredTestimonies =
    activeCategory === "All"
      ? testimonies
      : testimonies.filter((t) => t.category === activeCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.title || !formData.category || !formData.content) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Thank you for sharing your testimony! It will be reviewed and posted soon.");
    setFormData({ name: "", title: "", category: "", content: "" });
    setShowForm(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleLike = (id: string) => {
    const newLiked = new Set(likedTestimonies);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedTestimonies(newLiked);
    toast.success(newLiked.has(id) ? "Added to favorites" : "Removed from favorites");
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-52 pb-20 gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-foreground/70 font-semibold tracking-widest uppercase text-sm mb-4">
            Real Stories of Faith
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Testimonies
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Hear how God has transformed lives through faith, prayer, and His mighty hand.
          </p>
        </div>
      </section>

      {/* Featured Testimonies */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-primary text-sm uppercase tracking-widest mb-2">
                Highlights
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">Featured Testimonies</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonies
              .filter((t) => t.featured)
              .map((testimony, i) => (
                <ScrollReveal key={testimony.id} delay={i * 100}>
                  <div className="gradient-hero rounded-3xl p-8 text-primary-foreground hover-lift group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-display text-xl font-bold mb-1">{testimony.title}</h3>
                        <p className="text-sm text-primary-foreground/70">{testimony.name}</p>
                      </div>
                      <span className="px-3 py-1 bg-primary-foreground/20 rounded-full text-xs font-semibold">
                        {testimony.category}
                      </span>
                    </div>
                    <p className="text-primary-foreground/90 mb-6 line-clamp-4">{testimony.content}</p>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleLike(testimony.id)}
                        className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                      >
                        <Heart
                          className={`h-5 w-5 transition-all ${
                            likedTestimonies.has(testimony.id) ? "fill-current" : ""
                          }`}
                        />
                        {testimony.likes}
                      </button>
                      <button className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
          </div>
        </div>
      </section>

      {/* All Testimonies + Filters */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                All Testimonies
              </h2>
              <p className="text-muted-foreground">
                Browse through inspiring stories of faith and transformation.
              </p>
            </div>
          </ScrollReveal>

          {/* Category Filter */}
          <ScrollReveal>
            <div className="flex justify-center gap-3 mb-12 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-card text-foreground hover:bg-primary/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Testimonies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredTestimonies.map((testimony, i) => (
              <ScrollReveal key={testimony.id} delay={i * 100}>
                <div className="bg-card rounded-2xl p-6 shadow-sm hover-lift h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground mb-1">
                        {testimony.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{testimony.name}</p>
                    </div>
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full whitespace-nowrap ml-2">
                      {testimony.category}
                    </span>
                  </div>

                  <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-3">{testimony.content}</p>

                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <button
                      onClick={() => toggleLike(testimony.id)}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      <Heart
                        className={`h-4 w-4 transition-all ${
                          likedTestimonies.has(testimony.id) ? "fill-current text-primary" : ""
                        }`}
                      />
                      <span className="text-xs">{testimony.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm">
                      <Share2 className="h-4 w-4" />
                      Share
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Testimony */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-primary text-sm uppercase tracking-widest mb-2">
                Your Story Matters
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Share Your Testimony
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Have you experienced God's grace? We'd love to hear your story and share it with our community.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            {!showForm ? (
              <ScrollReveal>
                <div className="text-center py-12">
                  <Button
                    onClick={() => setShowForm(true)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 py-6 text-lg font-semibold shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    Share Your Testimony
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </ScrollReveal>
            ) : (
              <ScrollReveal>
                <div className="bg-card rounded-3xl p-8 sm:p-10 shadow-lg border border-border/50">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    Tell Your Story
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    Share how God has worked in your life. Your testimony could inspire others to trust God.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your name"
                          className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Category *
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        >
                          <option value="">Select category</option>
                          <option value="Healing">Healing</option>
                          <option value="Provision">Provision</option>
                          <option value="Family">Family</option>
                          <option value="Deliverance">Deliverance</option>
                          <option value="Career">Career</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Testimony Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        placeholder="Give your testimony a title"
                        className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Your Story *
                      </label>
                      <textarea
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us how God has worked in your life..."
                        className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="submit"
                        className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-[1.02]"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Submit Testimony
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowForm(false)}
                        className="flex-1 rounded-xl"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-hero text-primary-foreground">
        <div className="container-church mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Inspired by These Stories?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Join our community and experience God's transforming power in your own life. We'd love to see your story written next.
            </p>
            <Button className="bg-primary-foreground text-secondary hover:bg-primary-foreground/90 rounded-full px-10 py-3 font-semibold transition-all duration-300 hover:scale-105">
              Visit Us This Sunday
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Testimony;
