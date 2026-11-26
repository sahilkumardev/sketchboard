import localFont from "next/font/local";

const inter = localFont({
  src: [
    {
      path: "../fonts/inter.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const mono = localFont({
  src: [
    {
      path: "../fonts/mono-light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/mono-regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-mono-local",
  display: "swap",
});

export const fontVariables = `${inter.variable} ${mono.variable}`;
