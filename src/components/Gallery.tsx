import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { X } from "lucide-react";
import woodDelivery1 from "@/assets/gallery/wood-delivery-1.jpg";
import doorFrame from "@/assets/gallery/door-frame.jpg";
import tvCabinet from "@/assets/gallery/tv-cabinet.jpg";
import workerFurniture from "@/assets/gallery/worker-furniture.jpg";
import carvedDoor from "@/assets/gallery/carved-door.jpg";
import plainDoor from "@/assets/gallery/plain-door.jpg";
import shutteredDoor from "@/assets/gallery/shuttered-door.jpg";
import bedFrameDelivery from "@/assets/gallery/bed-frame-delivery.jpg";
import woodStacks from "@/assets/gallery/wood-stacks.jpg";
import woodInventory from "@/assets/gallery/wood-inventory.jpg";
import workshopDoorPainting from "@/assets/gallery/workshop-door-painting.jpg";
import workshopBedFrame from "@/assets/gallery/workshop-bed-frame.jpg";
import workshopCutting from "@/assets/gallery/workshop-cutting.jpg";
import workshopFacility from "@/assets/gallery/workshop-facility.jpg";
import woodLoading from "@/assets/gallery/wood-loading.jpg";
import woodWarehouse from "@/assets/gallery/wood-warehouse.jpg";

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: carvedDoor,
      title: t("Pintu Ukir Bali", "Balinese Carved Door"),
      category: t("Pintu", "Door")
    },
    {
      src: tvCabinet,
      title: t("Rak TV Custom", "Custom TV Cabinet"),
      category: t("Furniture", "Furniture")
    },
    {
      src: doorFrame,
      title: t("Kusen Pintu Kayu", "Wooden Door Frame"),
      category: t("Kusen", "Frame")
    },
    {
      src: shutteredDoor,
      title: t("Pintu Krepyak", "Shuttered Door"),
      category: t("Pintu", "Door")
    },
    {
      src: plainDoor,
      title: t("Pintu Kayu Solid", "Solid Wood Door"),
      category: t("Pintu", "Door")
    },
    {
      src: bedFrameDelivery,
      title: t("Ranjang Kayu Custom", "Custom Wooden Bed"),
      category: t("Furniture", "Furniture")
    },
    {
      src: workerFurniture,
      title: t("Proses Pembuatan Kitchen Set", "Kitchen Set Production"),
      category: "Wood Working"
    },
    {
      src: woodStacks,
      title: t("Pengiriman Kayu", "Wood Delivery"),
      category: t("Kayu", "Wood")
    },
    {
      src: woodInventory,
      title: t("Stok Kayu Berkualitas", "Quality Wood Stock"),
      category: t("Kayu", "Wood")
    },
    {
      src: woodDelivery1,
      title: t("Kayu Bulat Premium", "Premium Round Wood"),
      category: t("Kayu", "Wood")
    },
    {
      src: workshopDoorPainting,
      title: t("Proses Finishing Pintu", "Door Finishing Process"),
      category: t("Produksi", "Production")
    },
    {
      src: workshopBedFrame,
      title: t("Pembuatan Ranjang", "Bed Frame Construction"),
      category: t("Produksi", "Production")
    },
    {
      src: workshopCutting,
      title: t("Pemotongan Kayu", "Wood Cutting"),
      category: t("Produksi", "Production")
    },
    {
      src: workshopFacility,
      title: t("Fasilitas Workshop", "Workshop Facility"),
      category: t("Produksi", "Production")
    },
    {
      src: woodLoading,
      title: t("Pengiriman Kayu Premium", "Premium Wood Delivery"),
      category: t("Kayu", "Wood")
    },
    {
      src: woodWarehouse,
      title: t("Gudang Kayu", "Wood Warehouse"),
      category: t("Kayu", "Wood")
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t("Galeri Produk", "Product Gallery")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Lihat hasil karya furniture dan kayu berkualitas yang telah kami kerjakan",
                "See our quality furniture and woodwork that we have completed"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg cursor-pointer hover-scale animate-fade-in aspect-square border-4 border-border shadow-lg"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <p className="text-sm font-medium text-accent mb-1">{image.category}</p>
                    <h3 className="text-lg font-semibold">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-accent transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery"
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
