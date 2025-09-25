import { Bot, Palette } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Bot,
      title: "Machine Learning Model Deployment",
      description: "Deploying intelligent ML pipelines and systems that solve real-world problems. From data preprocessing to model optimization and production deployment.",
      features: [
        "End-to-end ML pipeline development",
        "Model optimization and fine-tuning",
        "AI-powered automation solutions",
        "Intelligent data processing systems"
      ]
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating user-friendly, accessible, and visually engaging interfaces that provide exceptional user experiences and drive engagement.",
      features: [
        "User-centered design approach",
        "Responsive web interfaces",
        "Accessibility-first development",
        "Interactive prototyping"
      ]
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transforming ideas into intelligent, user-focused solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="card-elevated h-full">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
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

export default Services;