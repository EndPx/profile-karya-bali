import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: Phone,
      title: "Owner",
      value: "087811899909",
      link: "https://wa.me/6287811899909"
    },
    {
      icon: MapPin,
      title: t("Alamat", "Address"),
      value: "Jl. Pandu No. 62 Br. Dukuh, Dalung, Kuta Utara, Badung",
      link: "https://maps.google.com/?q=Jl.+Pandu+No.+62+Br.+Dukuh+Dalung+Kuta+Utara+Badung"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t("Hubungi Kami", "Contact Us")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Hubungi kami untuk konsultasi dan informasi harga. Buka Senin - Sabtu jam 08.00 - 17.00 WITA",
                "Contact us for consultation and price information. Open Monday - Saturday 08.00 - 17.00 WITA"
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <Card 
                key={index}
                className="hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6 text-center">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                  <a href={info.link} className="text-muted-foreground hover:text-primary transition-colors">
                    {info.value}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="max-w-4xl mx-auto animate-fade-in">
            <CardContent className="pt-6">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.2!2d115.1667!3d-8.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMzknMDAuMCJTIDExNcKwMTAnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
