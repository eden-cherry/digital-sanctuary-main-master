import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Heart, Users, BookOpen, ArrowRight, Play } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import HeroCarousel from "@/components/HeroCarousel";
import heroImage from "@/assets/hero-church.jpg";
import congregationImage from "@/assets/Congregation_1.jpg";

const Index = () => {
  return (
    <div>
      {/* Hero Section */}
      <HeroCarousel />

      {/* Service Times */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                Join Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Service Times
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                day: "Sunday",
                title: "Sunday Worship",
                times: ["7:00 AM — First Service", "9:00 AM — Second Service", "11:00 AM — Third Service"],
                icon: Heart,
              },
              {
                day: "Wednesday",
                title: "Bible Study",
                times: ["5:00 PM — Life Application Service"],
                icon: BookOpen,
              },
              {
                day: "Saturday",
                title: "Prayer Meeting",
                times: ["4:00 PM — Evganelism"],
                icon: Users,
              },
            ].map((service, index) => (
              <ScrollReveal key={service.day} delay={index * 150}>
                <div className="glass-card rounded-2xl p-8 text-center hover-lift group">

                  {/* Top Icon */}

                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <p className="text-accent font-bold text-sm tracking-widest uppercase mb-2">
                    {service.day}
                  </p>
                  <h3 className="font-display text-xl font-bold text-foreground mb-4">
                    {service.title}
                  </h3>
                  
                  {/* Times */}
                  {service.times.map((time) => (
                    <p key={time} className="text-muted-foreground flex items-center justify-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-primary" />
                      {time}
                    </p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* Welcome Section */}
      <section className="section-padding bg-muted">
        <div className="container-church mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <img
                  src={congregationImage}
                  alt="Congregation worshipping"
                  className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-xl hidden sm:block">
                  <p className="font-display text-3xl font-bold">50+</p>
                  <p className="text-sm">Years of Faith</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                Welcome Home
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                You Belong Here
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                At The Redeemed Christian Church of God, we believe in the power of
                community and the transformative love of Jesus Christ. Whether you're
                taking your first step in faith or deepening your relationship with God,
                you'll find a warm, welcoming family here.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Our doors are always open. Come as you are, and discover a community
                that celebrates, supports, and grows together in grace.
              </p>
              <Link to="/about">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 transition-all duration-300 hover:scale-105"
                >
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />

        <div className="relative z-10 container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
              Your generous giving helps us reach more lives, build communities, and
              spread the Gospel across the nations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/give">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-10 py-6 rounded-full shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Give Today
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary-foreground/30 text-primary hover:bg-primary-foreground/10 text-lg px-10 py-6 rounded-full transition-all duration-300"
                >
                  Get In Touch
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Index;
