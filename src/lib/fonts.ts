import { cn } from "cn";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const FONT_CLASS_NAME = cn(
  "font-sans antialiased",
  geistSans.variable,
  geistMono.variable,
);

export { geistSans, geistMono };
