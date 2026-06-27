import Hero from "@/components/Hero";
import SceneMount from "@/components/SceneMount";

export default function Page() {
  return (
    <main className="vignette relative h-dvh w-screen overflow-hidden">
      <SceneMount />
      <Hero />
      <div className="grain" aria-hidden />
    </main>
  );
}
