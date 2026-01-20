import logo from "@/assets/urbanbuild-logo.png";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center gap-4 group">
            <img 
              src={logo} 
              alt="UrbanBuild Logo" 
              className="h-10 md:h-12 w-auto transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 mix-blend-normal"
            />
            
          </div>
              <div>
                <h3 className="text-lg font-bold text-card-foreground">UrbanBuild™</h3>
                <p className="text-xs text-muted-foreground">Roads & Bridges Division</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Engineering Progress With Precision.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection("about")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">About</button>
              <button onClick={() => scrollToSection("projects")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">Projects</button>
              <button onClick={() => scrollToSection("services")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">Services</button>
              <button onClick={() => scrollToSection("contact")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">Contact</button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>JollyGrant, Dehradun, Uttarakhand, India</p>
              <p>rnb@urbanbuild.in</p>
              <p>+91 8291722917 </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 UrbanBuild™. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
