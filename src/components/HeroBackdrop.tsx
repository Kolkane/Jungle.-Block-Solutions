/* Fond du héros : une grille parcourue de signaux, deux halos qui dérivent, et la grille qui s'éclaire
   sous le curseur. Tout est en CSS (globals.css) ; les signaux suivent les lignes de la grille (pas de 56 px). */

const GRID = "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)";
const MASK = "radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 75%)";
const BLUE = "hsla(218, 88%, 66%, 0.9)";
const YELLOW = "hsla(45, 93%, 58%, 0.85)";

// Signaux horizontaux : ligne de la grille (multiple de 56 px), durée, retard, couleur.
const BEAMS_X = [
  { top: 112, t: "9s", d: "0.6s", c: BLUE },
  { top: 336, t: "12s", d: "4.2s", c: YELLOW },
  { top: 504, t: "10s", d: "2.4s", c: BLUE },
];
// Signaux verticaux : la grille est centrée, ses lignes tombent à 50 % - 28 px, puis tous les 56 px.
const BEAMS_Y = [
  { left: "calc(50% - 420px)", t: "8s", d: "1.5s", c: BLUE },
  { left: "calc(50% - 140px)", t: "13s", d: "7s", c: BLUE },
  { left: "calc(50% + 252px)", t: "11s", d: "5.5s", c: YELLOW },
];

export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Halos */}
      <div className="hero-fade absolute inset-0">
        <div
          className="halo-a absolute -top-32 left-1/2 h-[560px] w-[560px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsla(218, 88%, 54%, 0.34) 0%, transparent 62%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="halo-b absolute right-[-8%] top-36 h-[380px] w-[380px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsla(45, 93%, 58%, 0.2) 0%, transparent 60%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* Grille et signaux, fondus vers les bords par le même masque */}
      <div className="hero-fade absolute inset-0" style={{ maskImage: MASK, WebkitMaskImage: MASK }}>
        <div
          className="absolute inset-0 opacity-[0.2]"
          style={{ backgroundImage: GRID, backgroundSize: "56px 56px", backgroundPosition: "center top" }}
        />
        {BEAMS_X.map((b) => (
          <span
            key={b.top}
            className="beam-x"
            style={{ top: b.top, ["--t" as string]: b.t, ["--d" as string]: b.d, ["--c" as string]: b.c }}
          />
        ))}
        {BEAMS_Y.map((b) => (
          <span
            key={b.left}
            className="beam-y"
            style={{ left: b.left, ["--t" as string]: b.t, ["--d" as string]: b.d, ["--c" as string]: b.c }}
          />
        ))}
      </div>

      {/* Grille plus vive, visible seulement autour du curseur */}
      <div
        className="hero-lens absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(140,180,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(140,180,255,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          backgroundPosition: "center top",
        }}
      />
    </div>
  );
}
