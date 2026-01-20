import expresswayImg from "@/assets/project-expressway.jpg";
import bridgeImg from "@/assets/project-bridge.jpg";
import urbanImg from "@/assets/project-urban.jpg";
import AnimatedSection from "./AnimatedSection";
import { MapPin } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Roorkee 4-Lane Highway Design",
      description: "The proposed 4-lane configuration is designed to accommodate current and future traffic demands, reduce congestion, enhance travel speed, and ensure safer movement for all road users. Special attention has been given to proper drainage, access control, and intersection design to improve overall pavement performance and service life.",
      image: expresswayImg,
      location: "Roorkee,Uttarakhand"
    },
    {
      title: "Yamuna River Cable-Stayed Bridge",
      description: "Iconic cable-stayed bridge featuring modern design and engineering excellence, spanning 450m with state-of-the-art structural systems.",
      image: bridgeImg,
      location: "Delhi NCR"
    },
    {
      title: "Pauri Urban Link Road",
      description: "Mountain terrain road rehabilitation project utilizing innovative pavement technology and geotechnical solutions for sustainable infrastructure.",
      image: urbanImg,
      location: "Uttarakhand"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection animation="fade-in">
          <div className="text-center mb-16">
            <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Featured Projects
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Projects That Define Our Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing our commitment to engineering excellence and innovation
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slide-up">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-all duration-500 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {project.location}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
