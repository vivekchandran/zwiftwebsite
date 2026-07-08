export interface GalleryItem {
  image: string;
  label: string;
  category: "Networking" | "Surveillance" | "Access Control" | "Infrastructure" | "Team";
}

export const galleryItems: GalleryItem[] = [
  { image: "/images/gallery/gallery-1.svg", label: "Network Operations Center", category: "Networking" },
  { image: "/images/gallery/gallery-2.svg", label: "Structured Cabling Rack", category: "Infrastructure" },
  { image: "/images/gallery/gallery-3.svg", label: "IP Camera Deployment", category: "Surveillance" },
  { image: "/images/gallery/gallery-4.svg", label: "Access Control Terminal", category: "Access Control" },
  { image: "/images/gallery/gallery-5.svg", label: "Server Room Build", category: "Infrastructure" },
  { image: "/images/gallery/gallery-6.svg", label: "Enterprise WiFi Survey", category: "Networking" },
  { image: "/images/gallery/gallery-7.svg", label: "Fiber Splicing Bay", category: "Infrastructure" },
  { image: "/images/gallery/gallery-8.svg", label: "Field Engineering Team", category: "Team" },
];
