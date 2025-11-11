import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-muted py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">CV. KARYA BALI</h3>
          <p className="text-muted-foreground mb-4">
            {t("Mewujudkan Impian Konstruksi Anda", "Making Your Construction Dreams Come True")}
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CV. KARYA BALI. {t("Hak Cipta Dilindungi", "All rights reserved")}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
