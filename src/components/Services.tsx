import { Hammer, Home, Building, Wrench, PaintBucket, Lightbulb } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Home,
      title: t("Kayu Jati", "Teak Wood"),
      description: t(
        "Kayu jati berkualitas premium untuk berbagai kebutuhan furniture dan konstruksi",
        "Premium quality teak wood for various furniture and construction needs"
      )
    },
    {
      icon: Building,
      title: t("Kayu Kamper & Merbau", "Camphor & Merbau Wood"),
      description: t(
        "Pilihan kayu solid dan tahan lama untuk proyek interior maupun eksterior",
        "Solid and durable wood choices for interior and exterior projects"
      )
    },
    {
      icon: Hammer,
      title: t("Kusen & Pintu", "Door Frames & Doors"),
      description: t(
        "Pembuatan kusen pintu dan jendela custom sesuai kebutuhan Anda",
        "Custom door and window frames manufacturing according to your needs"
      )
    },
    {
      icon: Wrench,
      title: "Wood Working",
      description: t(
        "Jasa pengerjaan kayu profesional dengan hasil rapi dan presisi tinggi",
        "Professional woodworking services with neat results and high precision"
      )
    },
    {
      icon: PaintBucket,
      title: t("Interior & Kitchen Set", "Interior & Kitchen Set"),
      description: t(
        "Desain dan pembuatan interior rumah serta kitchen set berkualitas",
        "Quality home interior design and kitchen set manufacturing"
      )
    },
    {
      icon: Lightbulb,
      title: t("Relling & Custom Furniture", "Railing & Custom Furniture"),
      description: t(
        "Pembuatan relling tangga dan berbagai furniture custom sesuai desain Anda",
        "Stair railing and various custom furniture manufacturing according to your design"
      )
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t("Layanan Kami", "Our Services")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Berbagai jenis kayu berkualitas dan layanan furniture profesional untuk kebutuhan Anda",
                "Various types of quality wood and professional furniture services for your needs"
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="hover:shadow-lg hover:border-primary/50 transition-all duration-300 hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
