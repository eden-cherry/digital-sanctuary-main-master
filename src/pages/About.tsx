import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, BookOpen, Users, Globe, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import pastorImage from "@/assets/pastorEmmanuelOkolo_Lead_Pastor_1.png";
import congregationImage from "@/assets/Congregation_1.jpg";

const About = () => {
  return (
    <div>
      {/* Page Hero */}
      <section className="relative pt-56 pb-20 gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-foreground/70 font-semibold tracking-widest uppercase text-sm mb-4">
            Get to Know Us
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            About Our Church
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            A story of faith, redemption, and divine purpose that spans decades and nations.
          </p>
        </div>
      </section>

      {/* Pastor Section */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <img
                  src={pastorImage}
                  alt="Our Pastor"
                  className="rounded-3xl shadow-2xl w-full max-w-md mx-auto object-cover aspect-[3/4]"
                />
                <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-2xl p-4 shadow-xl hidden sm:block">
                  <p className="font-display text-sm font-bold">Senior Pastor</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                Meet Our Pastor
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
                Pastor Emmanuel Okolo
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Pastor Emmanuel Okolo is a devoted servant of God with over 25 years of
                ministry experience. His passion for the Word of God and unwavering
                commitment to spreading the Gospel has touched countless lives across
                the globe.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Ordained under the covering of the Redeemed Christian Church of God, he
                leads with humility, wisdom, and a heart for community transformation.
                His teachings emphasize faith, family values, and the power of prayer.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Under his leadership, our parish has grown into a thriving community
                of believers, reaching across cultures and continents with the message
                of hope and redemption.
              </p>
              <Link to="/sermons">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 transition-all duration-300 hover:scale-105">
                  Watch His Sermons
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                Our Purpose
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Mission & Vision
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <ScrollReveal delay={100}>
              <div className="bg-card rounded-3xl p-10 shadow-lg hover-lift h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Heart className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To make heaven, to take as many people with us, to have a member of
                  RCCGTFV in every family of all nations, to accomplish No. 1 above by
                  holiness through the power of the Holy Spirit.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={250}>
              <div className="bg-card rounded-3xl p-10 shadow-lg hover-lift h-full">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                  <Globe className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To plant churches within five minutes walking distance in every city
                  and town of developing countries, and within five minutes driving
                  distance in every city and town of developed countries.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                What Guides Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Our Core Values
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: BookOpen, title: "Biblical Truth", desc: "We uphold the authority of Scripture in all we do." },
              { icon: Heart, title: "Love & Compassion", desc: "We serve our community with genuine care and empathy." },
              { icon: Users, title: "Unity & Fellowship", desc: "We are stronger together in faith and purpose." },
              { icon: Globe, title: "Global Impact", desc: "We are committed to reaching the nations with the Gospel." },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 100}>
                <div className="text-center p-8 rounded-2xl hover-lift group">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors duration-300">
                    <value.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Church History */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                Our Story
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
                A Legacy of Faith Since 1952
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                The Redeemed Christian Church of God was founded in 1952 by
                Rev. Josiah Olufemi Akindayomi in Lagos, Nigeria. What began as a
                small prayer group has grown into one of the largest Christian
                denominations in the world.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Under the leadership of Pastor E.A. Adeboye since 1981, the church
                has experienced phenomenal growth, with parishes in over 198 nations
                and territories worldwide.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Today, RCCGTFV continues to fulfill its divine mandate of spreading
                the Gospel to every corner of the earth, transforming lives through
                the power of God's love.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <img
                src={congregationImage}
                alt="Church congregation"
                className="rounded-3xl shadow-2xl w-full object-cover aspect-video"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
