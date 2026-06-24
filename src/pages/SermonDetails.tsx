import { Calendar, Clock, Headphones, PlayCircle, User, Video } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { sermons } from "@/data/sermons";

const SermonDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const sermon = sermons.find((item) => item.id === id) ?? sermons[0];

  if (!sermon) {
    return (
      <section className="min-h-screen bg-background pt-40">
        <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-md">
            <h1 className="font-display text-3xl font-bold text-foreground">Sermon Not Found</h1>
            <p className="mt-3 text-muted-foreground">
              The sermon you are trying to access does not exist.
            </p>
            <Link
              to="/sermons"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Back to Sermons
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
              to="/sermons"
              className="mb-8 inline-flex items-center text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
            >
              Back to sermons
            </Link>

            <header className="border-b border-primary-foreground/20 pb-8 sm:pb-10">
              <span className="mb-4 inline-flex rounded-full bg-primary-foreground/15 px-4 py-1 text-xs font-semibold tracking-wide text-primary-foreground">
                {sermon.category}
              </span>

              <h1 className="text-balance font-display text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
                {sermon.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                {sermon.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-primary-foreground/85">
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4 text-primary-foreground" />
                  {sermon.pastor}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary-foreground" />
                  {sermon.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary-foreground" />
                  {sermon.duration}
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
                src={sermon.thumbnail}
                alt={sermon.title}
                className="h-[250px] w-full object-cover sm:h-[340px] lg:h-[420px]"
              />
            </figure>

            <article className="mx-auto max-w-3xl rounded-2xl border border-border/80 bg-card p-6 shadow-md sm:p-10">
              <div className="mb-10">
                <h2 className="mb-4 inline-flex items-center gap-2 font-display text-2xl font-semibold text-foreground">
                  <Video className="h-5 w-5 text-primary" />
                  Video Sermon
                </h2>
                <div className="overflow-hidden rounded-xl border border-border/80 bg-black shadow-md">
                  <div className="aspect-video">
                    <iframe
                      src={sermon.videoEmbedUrl}
                      title={`${sermon.title} video`}
                      className="h-full w-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>
                <a
                  href={sermon.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <PlayCircle className="h-4 w-4" />
                  Open video on YouTube
                </a>
              </div>

              <div>
                <h2 className="mb-4 inline-flex items-center gap-2 font-display text-2xl font-semibold text-foreground">
                  <Headphones className="h-5 w-5 text-primary" />
                  Audio Sermon
                </h2>
                <div className="rounded-xl border border-border/80 bg-muted/40 p-4">
                  <audio controls className="w-full">
                    <source src={sermon.audioUrl} type="audio/mpeg" />
                    Your browser does not support audio playback.
                  </audio>
                </div>
                <a
                  href={sermon.audioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Headphones className="h-4 w-4" />
                  Open audio in new tab
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default SermonDetails;
