import Hero from "@/components/Hero";
import Proyectos from "@/components/Proyectos";
import SectionSnap from "@/components/SectionSnap";
import Trayectoria from "@/components/Trayectoria";

export default function Home() {
  return (
    <main>
      <SectionSnap
        pairs={[
          ["inicio", "trayectoria"],
          ["trayectoria", "proyectos"],
        ]}
      />
      <Hero />
      <Trayectoria />
      <Proyectos />
    </main>
  );
}
