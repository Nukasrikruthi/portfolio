import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import voiceTranslatorImage from '@/assets/voice-translator-project.jpg';
import cottonPestImage from '@/assets/cotton-pest-project.jpg';
import avelTourismImage from '@/assets/avel-tourism-project.jpg';

const Projects = () => {
  const projects = [
    {
      title: "Voice-to-Voice Multilingual Translator",
      description: "Converts speech into translated audio using advanced NLP and speech technologies. Supports multiple languages with real-time processing for seamless communication.",
      image: voiceTranslatorImage,
      technologies: ["Python", "NLP", "Speech Recognition", "Translation APIs", "Audio Processing"],
      features: [
        "Real-time speech recognition",
        "Multi-language translation",
        "Voice synthesis output",
        "Intuitive user interface"
      ]
    },
    {
      title: "Cotton Pests Detection using CNN",
      description: "AI-powered image classification model for early detection of cotton pests. Published in ICACIS conference, helping farmers protect their crops through technology.",
      image: cottonPestImage,
      technologies: ["Python", "CNN", "Computer Vision", "TensorFlow", "Image Processing"],
      features: [
        "Advanced CNN architecture",
        "High accuracy pest detection",
        "Early warning system",
        "Academic publication (ICACIS)"
      ],
      isPublished: true
    },
    {
      title: "Tourism Website – AVEL",
      description: "All-in-one travel platform featuring destination guides, booking tools, AI chat support, and virtual tours. Focus on usability, personalization, and AI integration.",
      image: avelTourismImage,
      technologies: ["React", "AI Integration", "UI/UX Design", "Travel APIs", "Virtual Tours"],
      features: [
        "Comprehensive destination guides",
        "Integrated booking system",
        "AI-powered chat support",
        "Virtual tour experiences"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Innovative solutions combining AI, machine learning, and user-centered design
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="card-elevated h-full flex flex-col">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform hover:scale-105"
                />
                {project.isPublished && (
                  <Badge className="absolute top-4 right-4 bg-accent">
                    Published
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;