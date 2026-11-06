import CursorGrid from "./CursorGrid.jsx";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#0f0d16]">
      <CursorGrid
        cellSize={60}
        color="#de6d1c"
        highlight="area"
        gridStyle="dashed"
        radius={140}
        holdTime={400}
        fadeDuration={1600}
        fillOpacity={0.06}
        gridOpacity={0.14}
        spotlight={0.6}
        clickPulse
      >
        <div className="flex h-full items-center justify-center px-6 text-white">
          <div className="text-center">
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
              Savandal
            </h1>
            <h2 className="mt-3 text-xl text-white/70 sm:text-2xl">
              Mac Robert
            </h2>
          </div>
        </div>
      </CursorGrid>
    </section>
  );
}
