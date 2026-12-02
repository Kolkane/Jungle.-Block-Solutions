/* Fond du héros : grille et deux halos, en CSS seul (apparition en fondu, sans JavaScript). */
export default function HeroBackdrop() {
  const mask = "radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 75%)";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Grille */}
      <div className="hero-fade absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: mask,
            WebkitMaskImage: mask,
          }}
        />
      </div>

      {/* Halos */}
      <div
        className="hero-fade absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, hsla(218, 88%, 54%, 0.28) 0%, transparent 60%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="hero-fade absolute right-[-10%] top-40 h-[360px] w-[360px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsla(45, 93%, 58%, 0.18) 0%, transparent 60%)",
          filter: "blur(50px)",
          ["--d" as string]: "0.2s",
        }}
      />
    </div>
  );
}
