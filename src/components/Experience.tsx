import { Building, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Experience = () => {
  const experiences = [
    {
      company: "Sria Infotech Pvt Ltd",
      role: "Machine Learning Intern",
      duration: "May 2025 - Present",
      location: "Onsite",
      type: "current",
      achievements: [
        "Developed OCR pipeline using PyMuPDF and OpenCV for document processing",
        "Implemented semantic search using sentence-transformers for NxDesk platform",
        "Built AI-powered search APIs for automated issue resolution",
        "Enhanced system efficiency through NLP integration"
      ]
    },
    {
      company: "Xebia",
      role: "AI Trainee",
      duration: "June 2024 - July 2024",
      location: "Remote",
      type: "completed",
      achievements: [
        "Performed sentiment analysis on YouTube comments dataset",
        "Utilized TextBlob and NLTK for natural language processing",
        "Created comprehensive data visualizations for insights",
        "Delivered actionable recommendations based on analysis results"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Building expertise through real-world applications of AI and machine learning
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="card-elevated">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Building className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-bold">{exp.company}</h3>
                      {exp.type === 'current' && (
                        <Badge variant="default" className="bg-accent">Current</Badge>
                      )}
                    </div>
                    <h4 className="text-lg font-semibold text-accent mb-2">{exp.role}</h4>
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h5 className="font-semibold text-lg mb-3">Key Achievements:</h5>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;