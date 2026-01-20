import { User } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Er. Gulshan Kumar",
      role: "Chief Project Coordinator (Bridge)",
      description:
        "35+ years of expertise in bridge design, instrumentation, and PMC for major infrastructure projects across India.",
    },
    {
      name: "Er. Binod Kumar",
      role: "Chief Project Coordinator (Highway)",
      description:
        "Specialist in rigid pavement, PQC technology, and comprehensive airport & highway instrumentation systems.",
    },
    {
      name: "Er. S. K. Singh",
      role: "Associate Road Safety Audit Engineer",
      description:
        "35+ years in highway engineering and construction management. Expert in road safety audits, accident analysis, pavement design, project planning, cost control, and QA/QC.",
    },
    {
      name: "Er. Sanjay Nautiyal",
      role: "Associate Structure Engineer",
      description:
        "Expert in structural design, load calculations, seismic analysis, and frame structures for hilly terrains. Proficient in AutoCAD and construction management.",
    },
    {
      name: "Er. Siddhant Raj",
      role: "Manager HQ / Highway Engineer",
      description:
        "Experienced in highway design, bituminous pavements, ATCC traffic analysis, construction materials, and site management. Skilled in AutoCAD and MS Office tools.",
    },
  ];

  return (
    <section
      id="team"
      className="relative py-24 bg-gradient-to-b from-muted/40 via-background to-background"
    >
      {/* Decorative background blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Meet the Minds Behind the Structures
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A team of seasoned professionals delivering excellence in infrastructure development
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative bg-card/80 backdrop-blur-md p-8 rounded-2xl border border-border 
                         transition-all duration-300 hover:-translate-y-1 hover:shadow-xl 
                         hover:border-primary/40"
            >
              {/* Accent line */}
              <span className="absolute left-0 top-6 h-12 w-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start gap-6">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="w-10 h-10 text-primary" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
