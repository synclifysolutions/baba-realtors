import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Zap,
  Droplets,
  Shield,
  TreePine,
  Lightbulb,
  Car,
  ArrowLeft,
  MessageCircle,
  Building2,
  Bus,
  GraduationCap,
  Factory,
  Home,
  Map,
  FileCheck,
  Landmark,
  Hospital,
  Plane,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import kaanchiLogo from "@/assets/kaanchi-logo.png";
import kaanchiModelCity from "@/assets/kaanchi-model-city.png";
import greenfield from "@/assets/green-field-logo.png";
import kaanchisubamnagar from "@/assets/kaanchi-suban-nagar.png";
import thadshinamurthy from "@/assets/Thadshinamurthy.png";

import govindhavadiLayout from "@/assets/govindhavadi-layout.png";
import kaanchiKaviyaLayout from "@/assets/kaanchi-kaviya-garden-layout.jpg";
import modelCityLayout from "@/assets/kaanchi-model-city-layout.jpg";
import vettriGreenFieldLayout from "@/assets/vettri-green-field-layout.jpg";
import subamNagarLayout from "@/assets/kaanchi-subam-nagar-layout.jpg";
import kaviyaQR from "@/assets/qr/kaviya-qr.png";
import modelCityQR from "@/assets/qr/modelcity-qr.png";
import vettriQR from "@/assets/qr/vettri-qr.png";

import type { LucideIcon } from "lucide-react";

interface LayoutInfo {
  name: string;
  location: string;
  approval: string;
  status: "open" | "limited" | "soldout";
  statusLabel: string;
  image: string;
  layoutImage?: string;
  amenities: { icon: LucideIcon; label: string }[];
}

const layoutData: Record<string, LayoutInfo> = {
  "kaanchi-kaviya-garden": {
    name: "Kaanchi Kaviya Garden",
    location: "Near Kanchipuram – Pannapakkam Nedunchaalai",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: kaanchiLogo,
    layoutImage: kaanchiKaviyaLayout,
    amenities: [
      { icon: FileCheck, label: "DTCP & RERA Approved Gated Community" },
      { icon: Car, label: "30ft & 23ft Wide Blacktop Roads" },
      { icon: Shield, label: "24-Hour Security" },
      { icon: Zap, label: "Individual EB Connections" },
      { icon: Droplets, label: "Drinking Water Facility" },
      { icon: Home, label: "Well-Developed Residential Area" },
      { icon: Landmark, label: "Near Karunthandalam – Panappakkam Main Road" },
      { icon: Lightbulb, label: "Arch Entrance & Street Lights" },
      { icon: Building2, label: "Shops & Basic Facilities Nearby" },
      { icon: Factory, label: "Near SIPCOT, Hyundai, Caparo & Industries" },
      { icon: Map, label: "Near Arcot – Thimmasamudram Road" },
      { icon: GraduationCap, label: "Nearby CBSE & Matriculation Schools" },
    ],
  },

  "kaanchi-model-city": {
    name: "Kaanchi Model City",
    location: "Ooveri - Kanchipuram",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: kaanchiModelCity,
    layoutImage: modelCityLayout,
    amenities: [
      { icon: FileCheck, label: "DTCP & RERA Approved Gated Community" },
      { icon: Droplets, label: "Drinking Water Facility" },
      { icon: Bus, label: "24-Hour Bus Connectivity" },
      { icon: MapPin, label: "1.2 km from Kanchipuram – Arakkonam Main Road" },
      { icon: Map, label: "5 km from Chennai–Bengaluru Highway" },
      { icon: Car, label: "0.5 km from Chennai–Bengaluru New Expressway" },
      { icon: Factory, label: "Near L&T, Jaguar (Tata) & SIPCOT Industries" },
      { icon: Landmark, label: "Located in Fast-Developing Area" },
      { icon: Plane, label: "8 km from Greenfield Airport" },
      { icon: GraduationCap, label: "Nearby Reputed Schools & Colleges" },
      { icon: Home, label: "Surrounded by Residential Developments" },
      { icon: Building2, label: "Flexible EMI Facility Available" },
    ],
  },

  "Vettri-Green-Field": {
    name: "Vettri Green Field",
    location: "Parameshwaramangalam - Ranipet District",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: greenfield,
    layoutImage: vettriGreenFieldLayout,
    amenities: [
      { icon: FileCheck, label: "DTCP Approved Gated Community" },
      { icon: Shield, label: "Compound Wall with 24-Hour Security" },
      { icon: Droplets, label: "Drinking Water Facility" },
      { icon: MapPin, label: "Just 50m from Karunthangal – Arakkonam Main Road" },
      { icon: Map, label: "2 km from Chennai–Bengaluru Express Highway" },
      { icon: Car, label: "500m from Upcoming Highway Project" },
      { icon: Factory, label: "Near SIPCOT & Major Industrial Companies" },
      { icon: Landmark, label: "Close to Chennai Green Field Project (6 km)" },
      { icon: Bus, label: "Easy Access to Railway Station" },
      { icon: GraduationCap, label: "Nearby Reputed Schools" },
      { icon: Hospital, label: "Hospitals & Healthcare Facilities Nearby" },
      { icon: Building2, label: "Colleges, Banks & Daily Essentials Nearby" },
    ],
  },

  "kaanchi-subam-nagar": {
    name: "Kaanchi Subam Nagar",
    location: "Ooveri - Kanchipuram",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: kaanchisubamnagar,
    layoutImage: subamNagarLayout,
    amenities: [
      { icon: FileCheck, label: "DTCP & RERA Approved Gated Community" },
      { icon: Droplets, label: "Drinking Water Facility" },
      { icon: Bus, label: "24-Hour Bus Connectivity" },
      { icon: MapPin, label: "1.2 km from Kanchipuram – Arakkonam Main Road" },
      { icon: Map, label: "0.5 km from Chennai–Bengaluru New Express Highway" },
      { icon: Car, label: "5 km from Chennai–Bengaluru Highway" },
      { icon: Factory, label: "Near L&T, Caparo & SIPCOT Industrial Zone" },
      { icon: Landmark, label: "Fast-Developing Growth Location" },
      { icon: Plane, label: "8 km from Greenfield Airport" },
      { icon: GraduationCap, label: "Nearby Reputed Schools & Colleges" },
      { icon: Home, label: "Surrounded by Developed Residential Areas" },
      { icon: CreditCard, label: "Flexible EMI Facility Available" },
    ],
  },

  "thadshinamurthynagar": {
    name: "Guru Thadshinamurthy Nagar",
    location: "Govindhavadi - Kanchipuram",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: thadshinamurthy,
    layoutImage: govindhavadiLayout,
    amenities: [
      { icon: FileCheck, label: "DTCP & RERA Approved Layout" },
      { icon: Shield, label: "Clear & Clean Title Deed" },
      { icon: Map, label: "Prime Location – 0.2 km from Chennai–Bengaluru NH" },
      { icon: MapPin, label: "Located in Kanchipuram – Near Chengalpattu" },
      { icon: Home, label: "Suitable for Immediate House Construction" },
      { icon: Bus, label: "24-Hour Bus Facility" },
      { icon: Landmark, label: "Well-Developed Infrastructure" },
      { icon: Factory, label: "Near L&T, Caparo, Mahindra World City & SIPCOT" },
      { icon: TreePine, label: "Good Groundwater Facility" },
      { icon: Hospital, label: "Easy Access to Hospitals" },
      { icon: GraduationCap, label: "Nearby Reputed Schools" },
      { icon: Building2, label: "Approved Residential Community" },
    ],
  },
};

const statusClass = {
  open: "bg-green-500 text-white",
  limited: "bg-orange-500 text-white",
  soldout: "bg-red-500 text-white",
};

export default function LayoutDetail() {
  const { id } = useParams<{ id: string }>();
  const layout = layoutData[id ?? ""] ?? layoutData["kaanchi-kaviya-garden"];
  const qrConfig: Record<string, { qr: string; mapUrl: string }> = {
  "kaanchi-kaviya-garden": {
    qr: kaviyaQR,
    mapUrl: "https://www.mappls.com/gk4o4n",
  },
  "kaanchi-model-city": {
    qr: modelCityQR,
    mapUrl: "https://maps.app.goo.gl/DEfoK8wqaX4tZHDa6?g_st=ic",
  },
  "Vettri-Green-Field": {
    qr: vettriQR,
    mapUrl: "https://maps.app.goo.gl/giLTvfsJmr56txWc8?g_st=ic",
  },
};

const qrData = qrConfig[id ?? ""];

  const projectFolders: Record<string, string> = {
    "kaanchi-kaviya-garden": "Kaanchi-Kaviya-Gardern",
    "kaanchi-model-city": "Kaanchi-Model-City",
    "Vettri-Green-Field": "Vettri-Green-Field",
    "kaanchi-subam-nagar": "Kaanchi-Subam-Nagar",
    "thadshinamurthynagar": "Guru-Thadshinamurthy-Nagar",
  };

  const folderName =
    projectFolders[id ?? ""] ?? "Kaanchi-Kaviya-Gardern";

  const images = import.meta.glob(
    "/src/assets/gallery/*/*.{jpg,png,jpeg,JPG,PNG}",
    { eager: true }
  );

  const galleryImages = Object.entries(images)
    .filter(([path]) => path.includes(`/gallery/${folderName}/`))
    .map(([, module]) => (module as any).default);

  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + galleryImages.length) %
          galleryImages.length
      );
    }
  };

  return (
    <>
      <main className="pt-24 pb-16 bg-offwhite min-h-screen px-4">
        <div className="container mx-auto max-w-6xl">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-navy/60 hover:text-navy mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <div className="bg-white rounded-3xl shadow-sm border border-gold/10 p-8">
            <div className="grid lg:grid-cols-2 gap-10">
              <ScrollReveal>
                <div className="relative rounded-2xl overflow-hidden">
                  <span
                    className={`absolute top-4 left-4 px-4 py-1 rounded-full text-xs font-bold ${statusClass[layout.status]}`}
                  >
                    {layout.statusLabel}
                  </span>

                  <img
                    src={layout.image}
                    alt={layout.name}
                    className="w-full h-[400px] object-contain bg-white p-10"
                  />
                </div>
              </ScrollReveal>

              <div>
               <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
  


</div>
<div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
  {/* LEFT SIDE */}
  <div>
    <h1 className="text-3xl font-bold text-navy">
      {layout.name}
    </h1>

    <p className="flex items-center gap-2 text-navy/70 mt-2">
      <MapPin className="w-4 h-4 text-gold" />
      {layout.location}
    </p>
  </div>

  {/* RIGHT SIDE */}
  {qrData && (
    <div className="bg-white border border-gold/20 rounded-xl shadow-md p-3 text-center w-fit">
      <p className="text-xs font-semibold text-navy mb-1">
        Click for location
      </p>

      <a
        href={qrData.mapUrl}
        target="_blank"
        rel="noreferrer"
      >
        <img
          src={qrData.qr}
          alt="Location QR"
          className="w-24 h-24 object-contain hover:scale-105 transition cursor-pointer"
        />
      </a>
    </div>
  )}

</div>

                
     

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {layout.amenities.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 p-3 bg-offwhite rounded-lg border border-gold/10"
                    >
                      <Icon className="w-4 h-4 text-gold" />
                      <span className="text-sm">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href="https://wa.me/919443729991"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>

                  <a
                    href="tel:+919443729991"
                    className="flex items-center justify-center gap-2 border border-navy text-navy py-3 rounded-xl font-bold hover:bg-navy hover:text-white transition"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Gallery Section */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-navy mb-6 text-center">
                Project Gallery
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {galleryImages.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt="Gallery"
                    onClick={() => setSelectedImage(index)}
                    className="w-full h-60 object-cover rounded-xl shadow-md hover:scale-105 transition duration-300 cursor-pointer"
                  />
                ))}
              </div>
            </div>

            {layout.layoutImage && (
              <div className="mt-16">
                <h2 className="text-2xl font-bold text-navy mb-6 text-center">
                  Layout Map
                </h2>

                <div className="rounded-2xl overflow-hidden shadow-xl border border-gold/20">
                  <img
                    src={layout.layoutImage}
                    alt="Layout Plan"
                    className="w-full h-auto object-cover"
                  />
                  
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-8 text-white"
          >
            <X size={32} />
          </button>

          <button onClick={prevImage} className="absolute left-6 text-white">
            <ChevronLeft size={40} />
          </button>

          <img
            src={galleryImages[selectedImage]}
            alt="Full View"
            className="max-h-[80%] max-w-[90%] rounded-xl"
          />

          <button onClick={nextImage} className="absolute right-6 text-white">
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </>
  );
}