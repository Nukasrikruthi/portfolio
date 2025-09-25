import { Code, Database, Settings, Wrench } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming & Libraries",
      icon: Code,
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "OpenCV", "Matplotlib", "Seaborn", "PyMuPDF", "Sentence-Transformers", "GTTs"]
    },
    {
      title: "Data Analysis",
      icon: Database,
      skills: ["Data Profiling", "Exploratory Data Analysis", "SQL", "Data Cleansing", "Statistical Analysis"]
    },
    {
      title: "Tools & Platforms",
      icon: Settings,
      skills: ["Git", "Google Colab", "VSCode", "Jupyter Notebook", "GitHub", "Linux"]
    },
    {
      title: "Specializations",
      icon: Wrench,
      skills: ["Machine Learning", "Natural Language Processing", "Computer Vision", "OCR Systems", "Semantic Search", "Sentiment Analysis"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="card-elevated h-full">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;