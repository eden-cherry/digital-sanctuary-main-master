import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const events = [
  {
    id: "thanksgiving",
    title: "Thanksgiving / Miracle Service",
    date: "Last Sunday of Every Month",
    category: "Monthly",
    type: "Monthly",
    description:
      "A powerful time of gratitude and testimony as we celebrate God's faithfulness.",
    featured: true,
  },
  {
    id: "manifest",
    title: "Manifest Conference",
    date: "October (Annually)",
    category: "Conference",
    type: "Annual",
    description:
      "Our flagship conference bringing believers together for powerful encounters.",
    featured: true,
  },
  {
    id: "leadership",
    title: "Leadership Retreat",
    date: "April (Annually)",
    category: "Annual",
    type: "Annual",
    description:
      "Intensive leadership development and spiritual refreshing for leaders.",
    featured: false,
  },
  {
    id: "evangelism",
    title: "Evangelism Outreach",
    date: "May (Annually)",
    category: "Outreach",
    type: "Outreach",
    description:
      "Taking the gospel to the streets and communities, sharing God's love.",
    featured: false,
  },
];

const ministries = [
  {
    title: "Leadership School",
    desc: "Training the next generation of leaders with practical ministry skills.",
  },
  {
    title: "Wellspring",
    desc: "Equipping believers for kingdom impact through spiritual growth programs.",
  },
];

const tabs = ["All", "Monthly", "Annual", "Outreach"];

const Events = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredEvents =
    activeTab === "All"
      ? events.filter((e) => !e.featured)
      : events.filter((e) => !e.featured && e.type === activeTab);

  return (
    <div>
      {/* HERO */}
      <section className="relative pt-52 pb-24 gradient-hero text-center overflow-hidden">
        <div className="container-church mx-auto px-4 text-primary-foreground">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" /> 
          <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center"></div>
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-foreground/20 text-sm">
            Events
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Upcoming Events
          </h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            Stay connected with what’s happening at Infinite Spring Ministries.
          </p>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary text-sm uppercase tracking-widest mb-2">
              Highlights
            </p>
            <h2 className="font-display text-3xl font-bold">Featured Events</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {events
              .filter((e) => e.featured)
              .map((event) => (
                <ScrollReveal key={event.id}>
                  <div className="gradient-hero rounded-3xl p-8 text-primary-foreground hover-lift">
                    <h3 className="font-display text-2xl font-bold mb-3">
                      {event.title}
                    </h3>
                    <p className="text-primary-foreground/80 mb-6">
                      {event.description}
                    </p>
                    <Link to={`/events/${event.id}`}>
                      <Link to="/event-details">
                        <Button className="bg-primary-foreground text-secondary rounded-full">
                          Learn More
                        </Button>
                      </Link>
                    </Link>
                  </div>
                </ScrollReveal>
              ))}
          </div>
        </div>
      </section>

      {/* ANNUAL CALENDAR + FILTERS */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold mb-4">
              Annual Calendar
            </h2>
            <p className="text-muted-foreground">
              Mark your calendar for important dates throughout the year.
            </p>
          </div>

          {/* FILTER TABS */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground hover:bg-primary/10"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredEvents.map((event) => (
              <ScrollReveal key={event.id}>
                <div className="bg-card p-6 rounded-2xl shadow-sm hover-lift">
                  <span className="inline-block mb-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
                    {event.category}
                  </span>
                  <h3 className="font-display text-lg font-bold mb-2">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {event.description}
                  </p>
                  <div className="flex items-center text-xs text-muted-foreground mb-4">
                    <Calendar className="h-4 w-4 mr-1" /> {event.date}
                  </div>
                  <Link
                    to="/event-details"
                    className="text-primary text-sm font-semibold"
                  >
                    View Details →
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ONGOING MINISTRIES */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary text-sm uppercase tracking-widest mb-2">
              Special Programs
            </p>
            <h2 className="font-display text-3xl font-bold">
              Ongoing Ministries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {ministries.map((m) => (
              <ScrollReveal key={m.title}>
                <div className="bg-card p-8 rounded-2xl shadow-sm hover-lift">
                  <h3 className="font-display text-xl font-bold mb-3">
                    {m.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{m.desc}</p>
                  <Link to="/event-details">
                    <Button variant="outline" className="rounded-full">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-hero text-primary-foreground">
        <div className="container-church mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Want to Stay Updated?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter and never miss an upcoming event or
            program.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-full text-foreground w-full"
            />
            <Button className="bg-primary-foreground text-secondary rounded-full px-8 mt-2">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
