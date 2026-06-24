
import { Calendar, User, Clock, Video } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { articles as blogPosts } from "@/data/articles";


const AllArticles: React.FC = () => (
  <ScrollReveal>
    <div className="overflow-hidden">
      <div className="gradient-hero text-center overflow-hidden from-secondary/90 via-secondary/70 to-secondary/90 pt-52 pb-24 text-primary-foreground">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2">
            <Link to="/blog" className="flex items-center gap-1 text-primary-foreground/90 text-sm font-medium hover:underline">
              <span className="inline-block">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"><path d="M15 9H3" /><path d="M9 15l-6-6 6-6" /></svg>
              </span>
              Back to Blog
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            All Articles
          </h1>

          <p className="max-w-2xl mx-auto text-lg opacity-90 leading-relaxed">
            Explore faith-building articles, practical teachings, and devotional insights
            to help you grow deeper in Christ and stay rooted in God&apos;s Word.
          </p>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/read-article/${post.id}`}
                className="bg-card rounded-2xl overflow-hidden hover-lift group shadow-md h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow">
                      <Video className="h-3 w-3 text-primary" />
                      Video
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-4 w-4 text-primary" />
                      {post.author}
                    </span>
                  </p>
                  <p className="text-muted-foreground text-sm mb-4 flex-1 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <p className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <Video className="h-3.5 w-3.5" />
                    {post.videoTitle}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-primary" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      {post.readTime}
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

export default AllArticles;

