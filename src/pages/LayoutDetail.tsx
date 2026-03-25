import { useParams, useNavigate } from "react-router-dom";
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
  Play,
  Download,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import kaanchiLogo from "@/assets/kaanchi-logo.png";
import kaanchiModelCity from "@/assets/kaanchi-model-city.png";
import greenfield from "@/assets/green-field-logo.png";
import kaanchisubamnagar from "@/assets/kaanchi-suban-nagar.png";
import thadshinamurthy from "@/assets/Thadshinamurthy.png";
import saravanagardern from "@/assets/saravana-gardern-layout.png";
import govindhavadiLayout from "@/assets/govindhavadi-layout.png";
import kaanchiKaviyaLayout from "@/assets/kaanchi-kaviya-garden-layout.jpg";
import modelCityLayout from "@/assets/kaanchi-model-city-layout.jpg";
import vettriGreenFieldLayout from "@/assets/vettri-green-field-layout.jpg";
import subamNagarLayout from "@/assets/kaanchi-subam-nagar-layout.jpg";
import kaviyaQR from "@/assets/qr/kaviya-qr.png";
import modelCityQR from "@/assets/qr/modelcity-qr.png";
import vettriQR from "@/assets/qr/vettri-qr.png";
import saravanagardernlogo from "@/assets/saravana-garden.png";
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

  "saravanagardern": {
    name: "Saravana Garden",
    location: "Kodambakkam Village, Nemili–Arakkonam",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: saravanagardernlogo,
    layoutImage: saravanagardern,
    amenities: [
      { icon: FileCheck, label: "DTCP & RERA Approved Layout" },
      { icon: Shield, label: "Clear & Clean Title Deed" },
      { icon: Map, label: "Just 1 km from Chennai–Bengaluru Express Highway" },
      { icon: MapPin, label: "Prime Location – Near Nemili & Arakkonam" },
      { icon: Hospital, label: "10 km from Nalandha Medical College Hospital" },
      { icon: Plane, label: "6 km from Upcoming Airport" },
      { icon: Landmark, label: "Near Rapidly Developing G Square Projects" },
      { icon: GraduationCap, label: "Nearby Schools & Educational Institutions" },
      { icon: Bus, label: "Easy Access to Bus, Rail & Transport Facilities" },
      { icon: Home, label: "Surrounded by Residential Houses" },
      { icon: TreePine, label: "Good Groundwater Facility" },
      { icon: Building2, label: "Ideal for Immediate Construction" },
    ],
  },
};

const statusClass = {
  open: "bg-green-500 text-white",
  limited: "bg-orange-500 text-white",
  soldout: "bg-red-500 text-white",
};

// Helper: detect if a file path is a video by its extension
const isVideo = (path: string) =>
  /\.(mp4|MP4|webm|WEBM|mov|MOV|ogg|OGG)$/.test(path);

export default function LayoutDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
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
    "saravanagardern": "Saravana-Garden",
  };

  const folderName = projectFolders[id ?? ""] ?? "Kaanchi-Kaviya-Gardern";

  // Updated glob pattern to include video extensions
  const media = import.meta.glob(
    "/src/assets/gallery/*/*.{jpg,png,jpeg,JPG,PNG,mp4,MP4,webm,WEBM,mov,MOV}",
    { eager: true }
  );

  // Build gallery with both src and isVideo flag
  const galleryMedia = Object.entries(media)
    .filter(([path]) => path.includes(`/gallery/${folderName}/`))
    .map(([path, module]) => ({
      src: (module as any).default as string,
      isVideo: isVideo(path),
    }));

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const nextMedia = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryMedia.length);
    }
  };

  const prevMedia = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(
        (selectedIndex - 1 + galleryMedia.length) % galleryMedia.length
      );
    }
  };

  const handleLayoutDownload = () => {
    if (!layout.layoutImage) return;
    const link = document.createElement("a");
    link.href = layout.layoutImage;
    const ext = layout.layoutImage.split(".").pop() ?? "jpg";
    link.download = `${layout.name.replace(/\s+/g, "-")}-Layout-Map.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <main className="pt-24 pb-16 bg-offwhite min-h-screen px-4 md:px-6">
        <div className="container mx-auto max-w-6xl">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-navy/60 hover:text-navy mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </button>

          <div className="bg-white rounded-3xl shadow-sm border border-gold/10 p-4 sm:p-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">

              <ScrollReveal>
                <div className="relative rounded-2xl overflow-hidden border border-gray-100">
                  <span
                    className={`absolute top-4 left-4 px-4 py-1 rounded-full text-xs font-bold shadow-sm ${statusClass[layout.status]}`}
                  >
                    {layout.statusLabel}
                  </span>
                  <img
                    src={layout.image}
                    alt={layout.name}
                    className="w-full h-[220px] sm:h-[300px] md:h-[400px] object-contain bg-white p-4 md:p-10"
                  />
                </div>
              </ScrollReveal>

              <div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-8">
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-navy leading-tight">
                      {layout.name}
                    </h1>
                    <p className="flex items-center gap-2 text-navy/70 mt-3 sm:mt-2 text-sm sm:text-base">
                      <MapPin className="w-5 h-5 shrink-0 text-gold" />
                      {layout.location}
                    </p>
                  </div>

                  {qrData && (
                    <div className="bg-white border border-gold/20 rounded-xl shadow-md p-4 text-center w-full md:w-fit flex flex-col items-center">
                      <p className="text-xs font-semibold text-navy mb-2">
                        Click for location
                      </p>
                      <a
                        href={qrData.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {layout.amenities.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 p-3.5 bg-offwhite rounded-lg border border-gold/10"
                    >
                      <Icon className="w-5 h-5 shrink-0 text-gold" />
                      <span className="text-sm font-medium">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="https://wa.me/919443729991"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-xl font-bold text-lg hover:bg-[#20bd5a] transition"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                  <a
                    href="tel:+919443729991"
                    className="flex items-center justify-center gap-2 border-2 border-navy text-navy py-3.5 rounded-xl font-bold text-lg hover:bg-navy hover:text-white transition"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* ── Gallery Section ── */}
            {galleryMedia.length > 0 && (
              <div className="mt-16 sm:mt-20">
                <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-6 text-center">
                  Project Gallery
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  {galleryMedia.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedIndex(index)}
                      className="relative w-full h-32 sm:h-40 md:h-60 rounded-xl overflow-hidden shadow-md cursor-pointer group hover:scale-105 transition duration-300"
                    >
                      {item.isVideo ? (
                        <>
                          {/* Video thumbnail preview — silent, no controls */}
                          <video
                            src={item.src}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                            preload="metadata"
                          />
                          {/* Play button overlay */}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition">
                            <div className="bg-white/90 rounded-full p-2 shadow-lg">
                              <Play className="w-6 h-6 text-navy fill-navy" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <img
                          src={item.src}
                          alt={`Gallery ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Layout Map ── */}
            {layout.layoutImage && (
              <div className="mt-16 sm:mt-20">
                <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-6 text-center">
                  Layout Map
                </h2>
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gold/20 bg-white">
                  <img
                    src={layout.layoutImage}
                    alt="Layout Plan"
                    className="w-full h-auto object-contain p-2 md:p-0"
                  />
                </div>

                {/* ── Download Button ── */}
                <div className="flex justify-center mt-6">
                  <button
                    onClick={handleLayoutDownload}
                    className="
                      inline-flex items-center gap-2.5
                      bg-navy text-white
                      px-8 py-3.5
                      rounded-xl
                      font-bold text-base
                      border-2 border-navy
                      shadow-md
                      transition-all duration-200
                      hover:bg-white hover:text-navy hover:shadow-lg hover:scale-105
                      active:scale-95
                    "
                  >
                    <Download className="w-5 h-5" />
                    Download Layout Map
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ── Lightbox ── */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-[100]">
          {/* Close button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 text-white hover:text-gold transition z-10"
          >
            <X size={36} />
          </button>

          {/* Previous */}
          <button
            onClick={prevMedia}
            className="absolute left-2 sm:left-6 text-white hover:text-gold transition z-10"
          >
            <ChevronLeft size={40} />
          </button>

          {/* Active media */}
          {galleryMedia[selectedIndex].isVideo ? (
            <video
              key={selectedIndex} // key forces remount so new video src loads properly
              src={galleryMedia[selectedIndex].src}
              controls
              autoPlay
              className="max-h-[80vh] max-w-[90vw] rounded-xl outline-none"
            />
          ) : (
            <img
              src={galleryMedia[selectedIndex].src}
              alt="Full View"
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl"
            />
          )}

          {/* Next */}
          <button
            onClick={nextMedia}
            className="absolute right-2 sm:right-6 text-white hover:text-gold transition z-10"
          >
            <ChevronRight size={40} />
          </button>

          {/* Counter */}
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {selectedIndex + 1} / {galleryMedia.length}
          </p>
        </div>
      )}
    </>
  );
}