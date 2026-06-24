
import { Calendar, Clock, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";

const event = {
  title: "Thanksgiving/Miracle Service",
  category: "Monthly",
  description: "A powerful time of gratitude and testimony as we celebrate God's faithfulness and witness His miraculous power.",
  about: [
    "Every last Sunday of the month, we gather as a family to celebrate God's faithfulness and witness His miraculous power in our midst.",
    "This special service is dedicated to thanksgiving, testimonies, and creating an atmosphere for God's supernatural intervention in every area of life.",
    "Come expecting miracles, breakthroughs, and divine encounters as we honor God together."
  ],
  highlights: [
    "Powerful praise and worship",
    "Testimony sharing session",
    "Miracle and healing prayers",
    "Special anointing service",
    "Communion and fellowship"
  ],
  details: {
    date: "Last Sunday of Every Month",
    time: "8:00 AM",
    location: "49 Old Aba Road, Rumuobiakani, Port Harcourt, Nigeria, 50102"
  }
};



const EventDetails: React.FC = () => (
  <>
    {/* Responsive header with margin for nav and ScrollReveal animation */}
    <ScrollReveal>
      <div className="gradient-hero text-center overflow-hidden from-secondary/90 via-secondary/70 to-secondary/90 pt-52 pb-24 text-primary-foreground">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2">
            <Link to="/events" className="flex items-center gap-1 text-primary-foreground/90 text-sm font-medium hover:underline">
              <span className="inline-block">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"><path d="M15 9H3" /><path d="M9 15l-6-6 6-6" /></svg>
              </span>
              Back to Events
          <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-xs font-semibold">{event.category}</span>
            </Link>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{event.title}</h1>
          <p className="text-lg mb-6">{event.description}</p>
        </div>
      </div>
    </ScrollReveal>
    {/* Responsive main content with ScrollReveal animation */}
    <ScrollReveal delay={100}>
      <div className="container-church mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8 md:gap-12 py-12">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-6">About This Event</h2>
          {event.about.map((para, idx) => (
            <p key={idx} className="text-lg text-muted-foreground mb-4">{para}</p>
          ))}
          <h3 className="text-xl font-semibold mt-10 mb-4">What to Expect</h3>
          <ul className="space-y-3">
            {event.highlights.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-primary" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full md:w-96 bg-card rounded-2xl shadow-md p-6 md:p-8 flex flex-col gap-6 mt-8 md:mt-0 hover-lift">
          <h3 className="text-lg font-semibold mb-4">Event Details</h3>
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="text-muted-foreground">Date</span>
            <span className="ml-auto font-medium">{event.details.date}</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-muted-foreground">Time</span>
            <span className="ml-8 font-medium">{event.details.time}</span>
          </div>
          <div className="flex items-start gap-2 mb-4">
            <span className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="h-4 w-4 text-primary" />
            </span>
            <span className="text-muted-foreground">Location</span>
            <span className="ml-auto font-medium">{event.details.location}</span>
          </div>
          <Link to="/contact">
          <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold shadow hover:bg-primary/90 transition-all mb-2 w-full sm:mb-0">
            Contact Us for Details
          </button>
          </Link>
          <Link to="/events">
            <button className="border border-primary text-primary px-6 py-2 rounded-full font-semibold hover:bg-primary/10 transition-all w-full">
              View All Events
            </button>
          </Link>
        </div>
      </div>
    </ScrollReveal>
  </>
);

export default EventDetails;
