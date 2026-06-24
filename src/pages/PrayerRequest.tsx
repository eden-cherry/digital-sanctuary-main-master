import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, Heart, Clock, User, FileText, AlertCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

interface PrayerRequest {
  id: string;
  name: string;
  category: string;
  request: string;
  date: string;
  isUrgent: boolean;
  prayerCount: number;
}

const prayerRequests: PrayerRequest[] = [
  {
    id: "1",
    name: "Anonymous",
    category: "Health",
    request: "Please pray for my mother who is undergoing surgery next week. Pray for successful recovery.",
    date: "Today",
    isUrgent: true,
    prayerCount: 156,
  },
  {
    id: "2",
    name: "Grace M.",
    category: "Family",
    request: "Seeking prayers for my daughter's exam results. She worked hard and we're trusting God for great results.",
    date: "2 hours ago",
    isUrgent: false,
    prayerCount: 89,
  },
  {
    id: "3",
    name: "John O.",
    category: "Finances",
    request: "Please intercede for my business as we face some financial challenges. Trusting God for a breakthrough.",
    date: "1 day ago",
    isUrgent: false,
    prayerCount: 124,
  },
  {
    id: "4",
    name: "Sister Priya",
    category: "Spiritual Growth",
    request: "Pray for a deeper relationship with God and wisdom to navigate life's challenges with faith.",
    date: "2 days ago",
    isUrgent: false,
    prayerCount: 67,
  },
  {
    id: "5",
    name: "Anonymous",
    category: "Career",
    request: "Please pray as I interview for my dream job. I need divine guidance and favor.",
    date: "3 days ago",
    isUrgent: true,
    prayerCount: 143,
  },
];

const categories = ["All", "Health", "Family", "Finances", "Career", "Spiritual Growth", "Other"];

const prayerTips = [
  {
    title: "Pray with Confidence",
    desc: "Come boldly before God's throne knowing He hears and cares about your requests.",
  },
  {
    title: "Pray Without Ceasing",
    desc: "Maintain continuous prayer throughout the day for the prayer requests of others.",
  },
  {
    title: "Believe and Receive",
    desc: "Have faith that God will answer prayers according to His perfect will.",
  },
];

const PrayerRequest = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    request: "",
    isUrgent: false,
  });
  const [showForm, setShowForm] = useState(false);
  const [praying, setPraying] = useState<Set<string>>(new Set());

  const filteredRequests =
    activeCategory === "All"
      ? prayerRequests
      : prayerRequests.filter((pr) => pr.category === activeCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.request) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Thank you for your prayer request. Our community will intercede for you.");
    setFormData({ name: "", category: "", request: "", isUrgent: false });
    setShowForm(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    if (target.name === "isUrgent") {
      setFormData({ ...formData, isUrgent: (target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [target.name]: target.value });
    }
  };

  const togglePraying = (id: string) => {
    const newPraying = new Set(praying);
    if (newPraying.has(id)) {
      newPraying.delete(id);
      toast.success("You've stopped interceding for this request");
    } else {
      newPraying.add(id);
      toast.success("Thank you for interceding! Continue to pray.");
    }
    setPraying(newPraying);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-52 pb-20 gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-foreground/70 font-semibold tracking-widest uppercase text-sm mb-4">
            Power of Intercession
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Prayer Requests
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Submit your prayer requests and join our community in intercession. We believe in the power of unified prayer.
          </p>
        </div>
      </section>

      {/* Prayer Tips */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-primary text-sm uppercase tracking-widest mb-2">
                How to Pray
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">Support Through Prayer</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {prayerTips.map((tip, i) => (
              <ScrollReveal key={tip.title} delay={i * 100}>
                <div className="bg-card rounded-3xl p-8 shadow-sm hover-lift text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">{tip.title}</h3>
                  <p className="text-muted-foreground">{tip.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Active Prayer Requests */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Current Prayer Requests
              </h2>
              <p className="text-muted-foreground">
                Join us in interceding for these prayer requests. Your prayers matter.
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

          {/* Prayer Requests Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredRequests.map((pr, i) => (
              <ScrollReveal key={pr.id} delay={i * 100}>
                <div className="bg-card rounded-2xl p-6 shadow-sm hover-lift h-full flex flex-col border border-border/50">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm font-semibold text-foreground">{pr.name}</p>
                      </div>
                      <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                        {pr.category}
                      </span>
                    </div>
                    {pr.isUrgent && (
                      <div className="flex items-center gap-1 px-3 py-1 bg-red-500/10 rounded-full">
                        <AlertCircle className="h-4 w-4 text-red-500" />
                        <span className="text-xs text-red-500 font-semibold">Urgent</span>
                      </div>
                    )}
                  </div>

                  {/* Request Text */}
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">{pr.request}</p>

                  {/* Footer */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {pr.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {pr.prayerCount} praying
                      </div>
                    </div>

                    <button
                      onClick={() => togglePraying(pr.id)}
                      className={`w-full py-2 rounded-lg font-semibold text-sm transition-all ${
                        praying.has(pr.id)
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      }`}
                    >
                      {praying.has(pr.id) ? "You're Praying" : "Pray With Us"}
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Prayer Request */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-primary text-sm uppercase tracking-widest mb-2">
                Share a Need
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Submit a Prayer Request
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Share your prayer request with our community. Whether intimate or urgent, our church family is ready to intercede for you.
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
                    Request Prayer
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </ScrollReveal>
            ) : (
              <ScrollReveal>
                <div className="bg-card rounded-3xl p-8 sm:p-10 shadow-lg border border-border/50">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    Prayer Request Form
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and our prayer team will intercede for your request.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Your Name (Optional)
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name or 'Anonymous'"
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
                          <option value="Health">Health</option>
                          <option value="Family">Family</option>
                          <option value="Finances">Finances</option>
                          <option value="Career">Career</option>
                          <option value="Spiritual Growth">Spiritual Growth</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Your Prayer Request *
                      </label>
                      <textarea
                        name="request"
                        value={formData.request}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Share what you would like prayer for..."
                        className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      />
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-red-500/5 rounded-xl border border-red-500/20">
                      <input
                        type="checkbox"
                        id="urgent"
                        name="isUrgent"
                        checked={formData.isUrgent}
                        onChange={handleChange}
                        className="w-4 h-4 rounded"
                      />
                      <label htmlFor="urgent" className="flex-1 text-sm font-semibold text-foreground cursor-pointer">
                        Mark as Urgent
                      </label>
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="submit"
                        className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-[1.02]"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Submit Request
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
              The Power of United Prayer
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              "If two of you on earth agree about anything they ask for, it will be done for them by my Father in heaven." - Matthew 18:19
            </p>
            <Button className="bg-primary-foreground text-secondary hover:bg-primary-foreground/90 rounded-full px-10 py-3 font-semibold transition-all duration-300 hover:scale-105">
              Join Prayer Service
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default PrayerRequest;
