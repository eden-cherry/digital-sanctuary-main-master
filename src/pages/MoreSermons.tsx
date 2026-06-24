import { Calendar, Clock, Play } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { sermons } from "@/data/sermons";

const moreSermons = sermons.slice(6);

const MoreSermons: React.FC = () => (
  <ScrollReveal>
    <div className="overflow-hidden">
      <div className="gradient-hero text-center overflow-hidden from-secondary/90 via-secondary/70 to-secondary/90 pt-52 pb-24 text-primary-foreground">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2">
            <Link
              to="/sermons"
              className="flex items-center gap-1 text-primary-foreground/90 text-sm font-medium hover:underline"
            >
              <span className="inline-block">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary-foreground"
                >
                  <path d="M15 9H3" />
                  <path d="M9 15l-6-6 6-6" />
                </svg>
              </span>
              Back to Sermons
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">More Sermons</h1>

          <p className="max-w-2xl mx-auto text-lg opacity-90 leading-relaxed">
            Explore powerful teachings designed to strengthen your faith, inspire spiritual growth,
            and equip you to live boldly for Christ.
          </p>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {moreSermons.map((sermon) => (
              <Link
                key={sermon.id}
                to={`/sermon/${sermon.id}`}
                className="bg-card rounded-2xl overflow-hidden hover-lift group shadow-md block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
            ))}
          </div>
        </div>
      </div>
    </div>
  </ScrollReveal>
);

export default MoreSermons;
