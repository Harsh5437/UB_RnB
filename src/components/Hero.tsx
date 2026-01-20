import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-bridge.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern infrastructure bridge at sunset"
          className="w-full h-full object-cover"
        />

        {/* 🔥 Added background blur */}
        <div className="absolute inset-0 bg-background/20 backdrop-blur-sm" />

        {/* Existing gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/98 via-background/85 to-background/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 z-10 pt-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary animate-glow" />
            <span className="text-black font-medium text-foreground">
              Engineering Progress With Precision..
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight animate-slide-up">
            Shaping the Future of{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-secondary bg-clip-text text-transparent">
              Connectivity
            </span>
          </h1>

          <p
            className="text-xl md:text-2xl text-black mb-10 leading-relaxed max-w-3xl animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            From expressways to iconic bridges, we design and build
            infrastructure that connects communities and drives growth across
            India.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Explore Projects
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>

            
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
  <div className="w-6 h-10 border-2 border-black rounded-full flex items-start justify-center p-2">
    <div className="w-1 h-3 bg-black rounded-full animate-glow" />
  </div>
</div>
    </section>
  );
};

export default Hero;
