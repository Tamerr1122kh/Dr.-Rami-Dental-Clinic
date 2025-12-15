import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useMousePosition } from "@/hooks/useScrollAnimation";

const HeroSection = () => {
  const mousePosition = useMousePosition();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-x-hidden">
      {/* Background image - full screen on mobile, right side on desktop */}
      <div 
        className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[60%] h-full"
        style={{
          backgroundImage: `url('/clinic-hero-new.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Soft gradient overlay for mobile - preserves image clarity */}
      <div 
        className="absolute inset-0 lg:hidden"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, transparent 40%, hsl(200 60% 98% / 0.15) 70%, hsl(200 60% 98% / 0.3) 100%)',
        }}
      />

      {/* Left side solid background for text - desktop only */}
      <div className="absolute top-0 left-0 w-[45%] h-full bg-[hsl(200_60%_98%)] hidden lg:block" />
      
      {/* Professional blend transition - desktop only */}
      <div 
        className="absolute top-0 left-[45%] w-[15%] h-full hidden lg:block"
        style={{
          background: 'linear-gradient(to right, hsl(200 60% 98%) 0%, hsl(200 60% 98% / 0.85) 25%, hsl(200 60% 98% / 0.5) 50%, hsl(200 60% 98% / 0.15) 75%, transparent 100%)',
        }}
      />

      {/* Desktop Content Container */}
      <div className="container-custom relative z-10 pt-24 pb-16 hidden lg:block">
        <div className="grid lg:grid-cols-2 gap-16 items-center px-8">
          {/* Desktop Content */}
          <div className="text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-light mb-6 animate-fade-in-up glow-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground/80">Trusted Dental Care</span>
            </div>

            {/* Title */}
            <h1 className="font-bold text-foreground mb-6 animate-fade-in-up animation-delay-100 overflow-visible">
              <span className="font-script text-7xl text-gradient glow-text inline pr-4 leading-loose px-1 overflow-visible">Perfect Smile</span>
              <br />
              <span className="text-brand-secondary text-4xl">Dental Clinic</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-muted-foreground mb-8 max-w-xl animate-fade-in-up animation-delay-200 leading-relaxed">
              Your trusted partner for dental care and a brighter smile. Experience gentle, professional dentistry with Dr. Rami Zarzour.
            </p>

            {/* Buttons */}
            <div className="flex flex-row gap-4 justify-start animate-fade-in-up animation-delay-300">
              <Button
                variant="hero"
                size="xl"
                onClick={() => scrollToSection("#booking")}
                className="group shine-effect"
              >
                Book an Appointment
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="hero-outline"
                size="xl"
                onClick={() => scrollToSection("#contact")}
                className="hover-glow"
              >
                Contact Us
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border/30 animate-fade-in-up animation-delay-400">
              {[
                { value: "20+", label: "Years Experience" },
                { value: "5000+", label: "Happy Patients" },
                { value: "98%", label: "Satisfaction" }
              ].map((stat, index) => (
                <div key={index} className="group cursor-default">
                  <p className="text-4xl font-bold text-gradient group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Empty right column - background image covers this area */}
          <div />
        </div>
      </div>

      {/* Mobile Content - Floating Glass Card at Bottom */}
      <div className="absolute inset-x-0 bottom-0 z-10 w-full px-4 pb-6 pt-4 lg:hidden">
        <div 
          className="w-full max-w-sm mx-auto rounded-2xl p-4 animate-fade-in-up"
          style={{
            background: 'rgba(255, 255, 255, 0.65)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 -4px 30px rgba(0, 0, 0, 0.08), 0 4px 20px rgba(0, 0, 0, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
          }}
        >
          {/* Badge & Title Row */}
          <div className="flex items-center justify-between mb-3">
            <div className="overflow-visible">
              <span className="font-script text-2xl text-gradient glow-text leading-normal overflow-visible">Perfect Smile</span>
              <span className="text-brand-secondary text-sm font-semibold block -mt-1">Dental Clinic</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 shrink-0">
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-medium text-primary">Trusted Care</span>
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            Your trusted partner for dental care and a brighter smile. Experience gentle, professional dentistry with Dr. Rami Zarzour.
          </p>

          {/* Buttons - Side by Side */}
          <div className="flex gap-2 mb-4">
            <Button
              variant="hero"
              size="sm"
              onClick={() => scrollToSection("#booking")}
              className="group shine-effect flex-1 text-xs font-semibold"
            >
              Book Appointment
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => scrollToSection("#contact")}
              className="flex-1 text-xs font-medium border-primary/30 text-primary hover:bg-primary/5"
            >
              Contact Us
            </Button>
          </div>

          {/* Stats - Compact */}
          <div className="flex justify-between items-center pt-3 border-t border-border/30">
            {[
              { value: "20+", label: "Years" },
              { value: "5000+", label: "Patients" },
              { value: "98%", label: "Satisfaction" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-lg font-bold text-gradient leading-tight">
                  {stat.value}
                </p>
                <p className="text-[9px] text-muted-foreground uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator - desktop only */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
