import React from "react";
import { User,   Compass,
  BookOpen,
  Hammer,
  Target,} from "lucide-react";

const About = () => {
 
 

  return (
    <div id="about-section" className="py-8 md:py-12 lg:py-16 relative overflow-hidden  ">
      
      
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-r from-gradient-primary to-gradient-secondary rounded-full opacity-5 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-60 h-60 bg-gradient-to-r from-gradient-accent to-gradient-pink rounded-full opacity-5 blur-3xl"></div>
      </div>

      <div className="container relative z-10" id="about">
        
        <div className={`text-center mb-14 `}>
          <div className="inline-flex items-center gap-3 mb-6">
            <User className="w-8 h-8 text-gradient-primary" />
            <span className="text-lg font-medium text-muted-foreground uppercase tracking-wider">
              Get to know me
            </span>
          </div>
          <h2 className="heading-secondary mb-6 font-jetbrains">
            <span className="text-gradient font-Libre">About Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Allow me to introduce myself and share my journey in technology and beyond.
          </p>
        </div>

        
        {/* <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          
          <div className={`flex justify-center `}>
            <div className="relative group">
              
              <div className="absolute inset-0 bg-gradient-to-r from-gradient-primary to-gradient-secondary rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              
              
              <div className="relative modern-card sm:p-8  p-6 hover-lift">
                <div className="relative overflow-hidden rounded-xl " data-aos="fade-up">
                  <img
                    src={Aboutimg}
                    alt="Rohit dhaka"
                    className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                
                <div className="absolute -top-4 -right-4 modern-card p-3 animate-float">
                  <Heart className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </div>
          </div>

          
          <div className={`space-y-8 `} data-aos="fade-up" >
            <div className="space-y-6" >
              <h3 className="text-3xl font-bold text-gradient">Rohit Dhaka</h3>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  My name is <span className="text-gradient font-semibold">Rohit Dhaka</span>. 
                  My interests span across technology, literature, and culinary arts. I am certified 
                  in <span className="text-gradient font-semibold">Frontend Development</span> from 
                  Radial Code, Hisar, and in <span className="text-gradient font-semibold">Backend </span> 
                  from TenC Coding Campues
                </p>
                
                <p>
                  Known for my <span className="text-gradient font-semibold">patience and tenacity</span>, 
                  I bring a focused and aggressive approach to meeting project deadlines and ensuring 
                  high-quality deliverables.
                </p>
                
                <p>
                  I have interests not only in technology but also in reading books, watching movies, 
                  video games, and cooking. I excel in meeting deadlines for my work.
                </p>
              </div>
            </div>

          
          </div>
        </div> */}
        <div className="grid lg:grid-cols-3 gap-6 mt-16">

  {/* Left */}
  <div className="modern-card sm:p-8  p-6">
  <div className="" data-aos="fade-up" >
            <div className="space-y-6" >
              <h3 className="text-3xl font-bold text-gradient">Who I Am</h3>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  My name is <span className="text-gradient font-semibold">Rohit Dhaka</span>. 
                  My interests span across technology, literature, and culinary arts. I am certified 
                  in <span className="text-gradient font-semibold">Frontend Development</span> from 
                  Radial Code, Hisar, and in <span className="text-gradient font-semibold">Backend </span> 
                  from TenC Coding Campues
                </p>
                
                <p>
                  Known for my <span className="text-gradient font-semibold">patience and tenacity</span>, 
                  I bring a focused and aggressive approach to meeting project deadlines and ensuring 
                  high-quality deliverables.
                </p>
                
                <p>
                  I have interests not only in technology but also in reading books, watching movies, 
                  video games, and cooking. I excel in meeting deadlines for my work.
                </p>
              </div>
            </div>

          
          </div>
  </div>

  {/* Center */}
  <div className="modern-card sm:p-8  p-6">
    <h3 className="text-3xl font-bold text-gradient">
      My Path So Far
    </h3>

    <div className="space-y-10 mt-6">

      <div className="flex gap-5">
        <div className="min-w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Compass className="w-6 h-6 text-gradient-primary" />
        </div>

        <div>
          <h4 className="font-semibold text-xl text-gradient-primary">
            Curiosity
          </h4>

          <p className="text-muted-foreground mt-2">
            Started learning how websites work and wrote my first line of
            code.
          </p>
        </div>
      </div>

      <div className="flex gap-5">
        <div className="min-w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-gradient-primary"  />
        </div>

        <div>
          <h4 className="font-semibold text-xl text-gradient-primary">
            Learning
          </h4>

          <p className="text-muted-foreground mt-2">
            Learned Frontend, Backend and built multiple projects.
          </p>
        </div>
      </div>

      <div className="flex gap-5">
        <div className="min-w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Hammer className="w-6 h-6 text-gradient-primary"  />
        </div>

        <div>
          <h4 className="font-semibold text-xl text-gradient-primary">
            Building
          </h4>

          <p className="text-muted-foreground mt-2">
            Developed real-world projects using MERN Stack.
          </p>
        </div>
      </div>

      <div className="flex gap-5">
        <div className="min-w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Target className="w-6 h-6 text-gradient-primary"  />
        </div>

        <div>
          <h4 className="font-semibold text-xl text-gradient-primary">
            Impact
          </h4>

          <p className="text-muted-foreground mt-2">
            Building scalable solutions that create value.
          </p>
        </div>
      </div>

    </div>
  </div>

  {/* Right */}
  <div className="modern-card sm:p-8  p-6">

    <div className="space-y-10">

      <div>
        <h4 className="text-3xl font-bold text-gradient">
          What I Believe
        </h4>

        <p className="text-muted-foreground mt-6">
          Code is more than syntax. It is a tool to solve real-world
          problems.
        </p>
      </div>

      <div>
        <h4 className="text-2xl font-semibold text-gradient-primary">
          What Drives Me
        </h4>

        <p className="text-muted-foreground mt-3">
          Learning every day, solving problems and building products
          people love.
        </p>
      </div>

      <div>
        <h4 className="text-2xl font-semibold text-gradient-primary">
          Beyond Code
        </h4>

        <p className="text-muted-foreground mt-3">
          Reading books, movies, gaming, travelling and exploring new
          technologies.
        </p>
      </div>

    </div>

  </div>

</div>

       
      </div>
    </div>
  );
};

export default About;
