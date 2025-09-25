import { GraduationCap, Heart, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate about technology and driven by the desire to create meaningful solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              I'm a dedicated computer science student specializing in AI & ML, currently pursuing my B.Tech 
              at Manav Rachna University. My journey in technology is driven by a passion for solving 
              real-world problems through innovative solutions.
            </p>
            
            <p className="text-lg leading-relaxed">
              With hands-on experience in machine learning, OCR systems, and semantic search technologies, 
              I've had the privilege of working with industry leaders like Sria Infotech and Xebia. 
              My work focuses on creating accessible, ethical AI solutions that make a positive impact.
            </p>

            <div className="flex items-center space-x-3 text-accent">
              <Heart className="h-5 w-5" />
              <span className="font-medium">Passionate about social impact through technology</span>
            </div>

            <div className="flex items-center space-x-3 text-accent">
              <Target className="h-5 w-5" />
              <span className="font-medium">Committed to continuous learning and growth</span>
            </div>
          </div>

          <Card className="card-elevated">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold">Education</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg">B.Tech in Computer Science Engineering</h4>
                  <p className="text-accent font-medium">Specialization: AI & ML</p>
                  <p className="text-muted-foreground">Manav Rachna University, Faridabad, Haryana</p>
                  <p className="text-sm text-muted-foreground">2021 - 2025</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;