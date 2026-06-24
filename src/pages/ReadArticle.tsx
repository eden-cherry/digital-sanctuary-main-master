import { Calendar, Clock, Quote, User, Video } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { articles } from "@/data/articles";

const ReadArticle: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((item) => item.id === id) ?? articles[0];

  if (!article) {
    return (
      <section className="min-h-screen bg-background pt-40">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-md">
            <h1 className="font-display text-3xl font-bold text-foreground">Article Not Found</h1>
            <p className="mt-3 text-muted-foreground">
              The article you are trying to read does not exist.
            </p>
            <Link
              to="/blog"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <ScrollReveal>
      <section className="gradient-hero overflow-hidden pt-36 pb-16 text-primary-foreground sm:pt-40 sm:pb-20 lg:pt-44">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
            >
              Back to articles
            </Link>

            <header className="border-b border-primary-foreground/20 pb-8 sm:pb-10">
              <span className="mb-4 inline-flex rounded-full bg-primary-foreground/15 px-4 py-1 text-xs font-semibold tracking-wide text-primary-foreground">
                {article.category}
              </span>

              <h1 className="text-balance font-display text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
                {article.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                {article.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-primary-foreground/85">
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4 text-primary-foreground" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary-foreground" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary-foreground" />
                  {article.readTime}
                </span>
              </div>
            </header>
          </div>
        </div>
      </section>

      <section className="bg-background pb-16 sm:pb-20">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mt-8 max-w-4xl sm:mt-10 lg:mt-12">
            <figure className="mb-10 overflow-hidden rounded-2xl border border-border/80 shadow-lg">
              <img
                src={article.image}
                alt={article.title}
                className="h-[250px] w-full object-cover sm:h-[340px] lg:h-[420px]"
              />
            </figure>

            <article className="mx-auto max-w-3xl">
              <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-md sm:p-10">
                <div className="mb-8">
                  <h2 className="mb-4 inline-flex items-center gap-2 font-display text-2xl font-semibold text-foreground">
                    <Video className="h-5 w-5 text-primary" />
                    {article.videoTitle}
                  </h2>
                  <div className="overflow-hidden rounded-xl border border-border/80 bg-black shadow-md">
                    <div className="aspect-video">
                      <iframe
                        src={article.videoEmbedUrl}
                        title={article.videoTitle}
                        className="h-full w-full"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>

                <p className="text-lg leading-8 text-foreground first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-primary">
                  {article.sections[0]?.paragraph}
                </p>

                <blockquote className="mt-8 rounded-xl border-l-4 border-accent bg-muted/50 px-5 py-4">
                  <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent">
                    <Quote className="h-4 w-4" />
                    Scripture Focus
                  </div>
                  <p className="font-display text-xl leading-relaxed text-foreground">
                    {article.quote}
                  </p>
                  <cite className="mt-2 block text-sm text-muted-foreground">
                    {article.scripture}
                  </cite>
                </blockquote>

                {article.sections.slice(1).map((section) => (
                  <div key={section.heading}>
                    <h2 className="mt-8 font-display text-2xl font-semibold text-foreground">
                      {section.heading}
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-foreground/95">{section.paragraph}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default ReadArticle;
