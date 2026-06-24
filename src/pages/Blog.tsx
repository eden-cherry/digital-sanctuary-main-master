import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Clock, Video } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { articles as blogPosts } from "@/data/articles";

const Blog = () => {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-52 pb-20 gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-foreground/70 font-semibold tracking-widest uppercase text-sm mb-4">
            Insights & Inspiration
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Our Blog
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Faith-building articles, devotionals, and teachings to nourish your spiritual journey.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <Link
              to={`/read-article/${featuredPost.id}`}
              className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-3xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-card rounded-3xl overflow-hidden shadow-xl hover-lift group">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground shadow-md">
                      <Video className="h-3.5 w-3.5 text-primary" />
                      Video Included
                    </span>
                  </div>
                </div>
                <div className="p-8 sm:p-10">
                  <span className="px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                    {featuredPost.category}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-4 mb-4 leading-tight group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <p className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    <Video className="h-4 w-4" />
                    {featuredPost.videoTitle}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1.5">
                      <User className="h-4 w-4 text-primary" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-primary" />
                      {featuredPost.date}
                    </span>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary px-8 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/90">
                    Read Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
                Latest Articles
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 100}>
                <Link
                  to={`/read-article/${post.id}`}
                  className="bg-card rounded-2xl overflow-hidden shadow-md hover-lift group h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="aspect-video overflow-hidden">
                    <div className="relative h-full w-full">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow">
                        <Video className="h-3 w-3 text-primary" />
                        Video
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold w-fit mb-3">
                      {post.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-1 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link to="/all-articles">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 transition-all duration-300"
                >
                  View All Articles
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Blog;

