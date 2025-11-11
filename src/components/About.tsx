import { Building2, Users, Award, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  
  const stats = [
    { 
      icon: Building2, 
      label: t("Jenis Kayu", "Wood Types"), 
      value: "10+" 
    },
    { 
      icon: Users, 
      label: t("Pelanggan Puas", "Happy Clients"), 
      value: "500+" 
    },
    { 
      icon: Award, 
      label: t("Tahun Pengalaman", "Years Experience"), 
      value: "10+" 
    },
    { 
      icon: TrendingUp, 
      label: t("Produk Furniture", "Furniture Products"), 
      value: "50+" 
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t("Tentang Kami", "About Us")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Supplier kayu berkualitas dan jasa furniture terpercaya dengan harga terjangkau",
                "Quality wood supplier and trusted furniture services with affordable prices"
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="border-primary/20 hover:border-primary/50 transition-all duration-300 hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6 text-center">
                  <stat.icon className="h-10 w-10 mx-auto mb-3 text-primary" />
                  <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="prose prose-lg max-w-3xl mx-auto text-center animate-fade-in">
            <p className="text-muted-foreground">
              {t(
                "Kami menyediakan berbagai macam jenis kayu berkualitas tinggi seperti Jati, Kamper, Merbau, dan Ulin. Selain itu, kami juga melayani pembuatan furniture custom seperti kusen, pintu, jendela, interior, relling, wood working, counter kitchen set, dan masih banyak lagi. Harga sangat terjangkau dan kualitas tidak perlu diragukan lagi!",
                "We provide various types of high-quality wood such as Teak, Camphor, Merbau, and Ironwood. In addition, we also serve custom furniture manufacturing such as door frames, doors, windows, interiors, railings, woodworking, kitchen set counters, and much more. Very affordable prices and quality that needs no doubt!"
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
