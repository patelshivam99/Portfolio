import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Development",
    description:
      "Building scalable and maintainable applications with clean architecture.",
  },
  {
    icon: Rocket,
    title: "Fast Performance",
    description:
      "Creating smooth and optimized experiences that users enjoy.",
  },
  {
    icon: Users,
    title: "User Focus",
    description:
      "Designing products with usability and real user needs in mind.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Exploring new technologies and improving every day.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Column */}
          <div className="space-y-8">

            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">

              Turning ideas into

              <span className="font-serif italic font-normal text-white">
                {" "}
                meaningful digital experiences.
              </span>

            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">

              <p>
                I'm Shivam Patel, a Computer Science student passionate
                about building modern web applications and exploring
                the power of AI. What started as curiosity about websites
                has evolved into creating projects that solve real-world
                problems.
              </p>

              <p>
                I work mainly with React, MERN stack, Tailwind CSS and AI
                tools, focusing on responsive interfaces and smooth user
                experiences. I enjoy turning ideas into clean and scalable
                products.
              </p>

              <p>
                Beyond coding, I continuously learn new technologies,
                experiment with projects, and challenge myself to build
                solutions that are both useful and impactful.
              </p>

            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">

              <p className="text-lg font-medium italic text-foreground">

                "I don't just build websites — I create experiences
                that feel modern, solve problems, and leave an impact."

              </p>

            </div>

          </div>

          {/* Right Column */}
          <div className="grid sm:grid-cols-2 gap-6">

            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in hover:scale-105 transition-all duration-300"
                style={{
                  animationDelay: `${(idx + 1) * 100}ms`,
                }}
              >

                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">

                  <item.icon className="w-6 h-6 text-primary" />

                </div>

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;