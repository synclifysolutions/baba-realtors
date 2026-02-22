import { useParams, Link } from "react-router-dom";
import {
  MapPin, Download, Phone, Calendar, CheckCircle2,
  Zap, Droplets, Shield, TreePine, Lightbulb, Car,
  ArrowLeft, QrCode, MessageCircle // Added for the new layout
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import layout1 from "@/assets/layout-1.jpg";
import layout2 from "@/assets/layout-2.jpg";
import layout3 from "@/assets/layout-3.jpg";
import type { LucideIcon } from "lucide-react";

interface LayoutInfo {
  name: string;
  location: string;
  approval: string;
  status: "open" | "limited" | "soldout";
  statusLabel: string;
  image: string;
  plotSizes: string[];
  priceRange: string;
  totalPlots: number;
  nearbyLandmarks: string[];
  amenities: { icon: LucideIcon; label: string }[];
}

const layoutData: Record<string, LayoutInfo> = {
  "sunrise-enclave": {
    name: "Sunrise Enclave",
    location: "NH-48 Corridor, 32 km from City Centre, Chennai",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: layout1,
    plotSizes: ["1200 sqft", "1500 sqft", "2400 sqft"],
    priceRange: "₹18 Lakhs – ₹42 Lakhs",
    totalPlots: 180,
    nearbyLandmarks: [
      "Proposed SIPCOT IT Park (3 km)",
      "NH-48 Highway (0.5 km)",
      "Kancheepuram Town (8 km)",
      "Ponneri Rly. Station (5 km)",
    ],
    amenities: [
      { icon: Car,      label: "40ft BT Roads" },
      { icon: Zap,      label: "EB Line Provision" },
      { icon: Droplets, label: "Water Facility" },
      { icon: Shield,   label: "Compound Wall" },
      { icon: TreePine, label: "Central Park" },
      { icon: Lightbulb, label: "Street Lights" },
    ],
  },
  "heritage-gardens": {
    name: "Heritage Gardens",
    location: "IT Expressway, 18 km from Tech Park, Chennai",
    approval: "RERA Registered",
    status: "limited",
    statusLabel: "Limited Availability",
    image: layout2,
    plotSizes: ["1500 sqft", "2000 sqft", "3000 sqft"],
    priceRange: "₹24 Lakhs – ₹68 Lakhs",
    totalPlots: 240,
    nearbyLandmarks: [
      "Chennai-Bangalore Expressway (1 km)",
      "Oragadam Industrial Hub (4 km)",
      "GST Road (2 km)",
      "Vandalur Zoo (6 km)",
    ],
    amenities: [
      { icon: Car,      label: "40ft / 30ft Roads" },
      { icon: Zap,      label: "EB Connection" },
      { icon: Droplets, label: "Bore Well" },
      { icon: Shield,   label: "Gated Entry" },
      { icon: TreePine, label: "Landscaped Park" },
      { icon: Lightbulb, label: "Solar Street Lights" },
    ],
  },
  "meridian-valley": {
    name: "Meridian Valley",
    location: "Outer Ring Road, Near Proposed Metro, Chennai",
    approval: "DTCP + RERA",
    status: "open",
    statusLabel: "Open for Booking",
    image: layout3,
    plotSizes: ["1200 sqft", "1800 sqft", "2400 sqft", "4800 sqft"],
    priceRange: "₹32 Lakhs – ₹1.5 Cr",
    totalPlots: 320,
    nearbyLandmarks: [
      "Proposed Metro Station (1.2 km)",
      "Outer Ring Road (0.3 km)",
      "Chennai Airport (22 km)",
      "IT Corridor (9 km)",
    ],
    amenities: [
      { icon: Car,      label: "60ft / 40ft Roads" },
      { icon: Zap,      label: "Underground EB" },
      { icon: Droplets, label: "Municipal Water" },
      { icon: Shield,   label: "24/7 Security" },
      { icon: TreePine, label: "Jogging Track & Park" },
      { icon: Lightbulb, label: "LED Street Lights" },
    ],
  },
};

// Updated badge colors to match the "Green/Completed" look from screenshot if needed,
// but kept your variable names.
const statusClass = {
  open:    "bg-green-500 text-white",
  limited: "bg-orange-500 text-white",
  soldout: "bg-red-500 text-white",
};

export default function LayoutDetail() {
  const { id }  = useParams<{ id: string }>();
  const layout  = layoutData[id ?? ""] ?? layoutData["sunrise-enclave"];

  return (
    <main className="pt-24 pb-16 bg-offwhite min-h-screen px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        
        {/* Back Navigation */}
        <Link to="/" className="inline-flex items-center gap-2 text-navy/60 hover:text-navy font-body font-medium mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        {/* Main Clean Card Layout */}
        <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm border border-gold/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

            {/* LEFT COLUMN: Visuals & Status */}
            <div className="flex flex-col gap-6">
              <ScrollReveal>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] group shadow-inner">
                  {/* Status Badge - Top Left */}
                  <span className={`absolute top-6 left-6 z-10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${statusClass[layout.status]}`}>
                    {layout.statusLabel}
                  </span>
                  
                  {/* Image */}
                  <img
                    src={layout.image}
                    alt={layout.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Site View Label - Bottom Left */}
                  <div className="absolute bottom-6 left-6 bg-navy/80 backdrop-blur-sm text-offwhite px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-gold" /> Site View
                  </div>
                </div>
              </ScrollReveal>

              {/* Project Logo Area (Placeholder for structure match) */}
              <div className="hidden lg:flex items-center justify-center p-8 bg-offwhite/50 rounded-2xl border border-dashed border-gold/20">
                <div className="text-center">
                   <h3 className="font-display text-xl text-navy font-bold">{layout.name}</h3>
                   <p className="text-xs text-navy/50 font-body mt-1">Master Plan & Layout View</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Details & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Header Section */}
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-3">
                      {layout.name}
                    </h1>
                    <p className="flex items-center gap-2 text-navy/70 font-body text-sm">
                      <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                      {layout.location}
                    </p>
                  </div>
                  
                  {/* QR Code Section */}
                  <div className="hidden sm:flex flex-col items-center gap-2">
                    <div className="w-20 h-20 bg-white border border-gold/20 rounded-xl flex items-center justify-center shadow-sm">
                      <QrCode className="w-10 h-10 text-navy" />
                    </div>
                    <span className="text-[10px] text-gold font-bold uppercase tracking-wider">Scan to Visit</span>
                  </div>
                </div>

                {/* Info Pills Grid (Amenities & Stats) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                   {/* Approval Badge */}
                   <div className="flex items-center gap-3 p-4 rounded-xl bg-offwhite border border-gold/10">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="font-body text-sm font-semibold text-navy">{layout.approval}</span>
                   </div>
                   
                   {/* Price Badge */}
                   <div className="flex items-center gap-3 p-4 rounded-xl bg-offwhite border border-gold/10">
                      <Download className="w-5 h-5 text-gold" /> {/* Using Download icon as generic money placeholder or change to IndianRupee if avail */}
                      <span className="font-body text-sm font-semibold text-navy">{layout.priceRange}</span>
                   </div>

                   {/* Dynamic Amenities */}
                   {layout.amenities.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3 p-4 rounded-xl bg-offwhite border border-gold/10 hover:border-gold/30 transition-colors">
                      <Icon className="w-5 h-5 text-gold" />
                      <span className="font-body text-sm font-medium text-navy/80">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="space-y-6 pt-6 border-t border-gold/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="https://wa.me/919443729991" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-body font-bold text-sm shadow-sm transition-all hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5" /> WhatsApp
                  </a>
                  <a
                    href="tel:+919443729991"
                    className="flex items-center justify-center gap-2 border border-navy/10 text-navy hover:bg-navy hover:text-white py-4 rounded-xl font-body font-bold text-sm transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" /> Call Now
                  </a>
                </div>
                
                {/* Additional Links */}
                <div className="flex items-center justify-center gap-6 text-xs font-body font-medium text-navy/50">
                  <span className="flex items-center gap-1.5"><Shield className="w-3 h-3" /> 100% Clear Documents</span>
                  <span className="flex items-center gap-1.5"><Car className="w-3 h-3" /> Site Visit Available</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}