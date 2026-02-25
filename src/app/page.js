import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Structure from "@/components/Structure";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Arena Zero 87 - Torneio de Beach Tennis 2026",
  description: "Landing page oficial para o Torneio de Beach Tennis Arena Zero 87 em Garanhuns - PE. Inscreva-se já!",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-primary font-sans text-foreground overflow-x-hidden">
      <Hero />
      <Pricing />
      <Structure />
      <Footer />
    </main>
  );
}

