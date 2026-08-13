import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EcoTrack Wales | Environmental Intelligence",
  description: "A full-stack environmental intelligence dashboard for Wales."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
