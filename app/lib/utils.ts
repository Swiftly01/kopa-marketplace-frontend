import chair from "@/app/assets/product-chair.jpg";
import desk from "@/app/assets/product-desk.jpg";
import laptop from "@/app/assets/product-laptop.jpg";
import sneakers from "@/app/assets/product-sneakers.jpg";
import { clsx, type ClassValue } from "clsx";
import { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export  type SavedItem = {
  id: string;
  title: string;
  category: string;
  price: string;
  oldPrice?: string;
  image: string | StaticImageData;
  camp: string;
  verified: boolean;
  status?: "in_stock" | "sold_out" | "pending";
};

export const items: SavedItem[] = [
  {
    id: "1",
    title: "MacBook Pro M1 2020 (8GB/256GB) - Silver",
    category: "Electronics • Laptops",
    price: "₦140,000",
    image: laptop,
    camp: "Lagos Camp",
    verified: true,
    status: "in_stock",
  },
  {
    id: "2",
    title: "Ergonomic Mesh Office Chair",
    category: "Furniture • Chairs",
    price: "₦35,000",
    image: chair,
    camp: "Abuja Camp",
    verified: true,
    status: "in_stock",
  },
  {
    id: "3",
    title: "Adjustable Standing Desk Converter",
    category: "Furniture • Desks",
    price: "₦45,000",
    oldPrice: "₦45,000",
    image: desk,
    camp: "Abuja Camp",
    verified: true,
    status: "sold_out",
  },
  {
    id: "4",
    title: "Nike Air Zoom Pegasus 38",
    category: "Fashion • Shoes",
    price: "₦25,000",
    image: sneakers,
    camp: "Port Harcourt Camp",
    verified: false,
    status: "pending",
  },
];

