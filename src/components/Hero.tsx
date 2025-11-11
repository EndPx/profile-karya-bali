import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import woodBackground from "@/assets/wood-bg-2.jpg";
import logo from "@/assets/logo-karya-bali.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${woodBackground})` }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content - Left */}
            <div className="space-y-6 animate-fade-in text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
                CV. <span className="text-accent">KARYA BALI</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 drop-shadow-md">
                {t(
                  "Supplier Kayu Berkualitas & Jasa Furniture - Harga Terjangkau, Kualitas Terpercaya",
                  "Quality Wood Supplier & Furniture Services - Affordable Prices, Trusted Quality"
                )}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <Button size="lg" onClick={scrollToContact} className="text-lg px-8 py-6 hover-scale">
                  {t("Hubungi Kami", "Contact Now")} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" onClick={scrollToGallery} className="text-lg px-8 py-6 hover-scale bg-white/10 text-white border-white hover:bg-white hover:text-primary">
                  {t("Portofolio Kami", "Our Portfolio")} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Logo - Right */}
            <div className="flex justify-center md:justify-end animate-scale-in">
              <img 
                src={logo} 
                alt="CV. Karya Bali Logo" 
                className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
