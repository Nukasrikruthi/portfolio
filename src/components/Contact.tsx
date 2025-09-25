import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "srikruthinuka14@gmail.com",
      href: "mailto:srikruthinuka14@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 6302894103",
      href: "tel:+916302894103"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Nuka Srikruthi",
      href: "https://linkedin.com/in/nuka-srikruthi"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Faridabad, Haryana, India",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's collaborate on exciting projects and innovative solutions
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <Card key={index} className="card-elevated">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2">{contact.label}</h3>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="text-muted-foreground hover:text-primary transition-colors break-words"
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <span className="text-muted-foreground break-words">{contact.value}</span>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="card-elevated">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Start a Project?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm always interested in new opportunities and collaborations. Whether you have a 
                project in mind or just want to connect, feel free to reach out!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="mailto:srikruthinuka14@gmail.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a 
                    href="https://linkedin.com/in/nuka-srikruthi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;