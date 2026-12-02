/**
 * Ambient background. Pure CSS, no JS, rendered once on the server:
 * three drifting aurora blobs, a masked dot grid, and a vignette.
 * The film grain comes from the `grain` class on <body>.
 */
export default function Backdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 dot-grid opacity-60" />

      <div
        className="aurora absolute -top-[22%] left-[8%] h-[52vw] w-[52vw] rounded-full opacity-[0.16] blur-[110px]"
        style={{ background: "radial-gradient(circle, #FFB15C 0%, transparent 68%)" }}
      />
      <div
        className="aurora absolute top-[26%] right-[2%] h-[46vw] w-[46vw] rounded-full opacity-[0.14] blur-[120px]"
        style={{
          background: "radial-gradient(circle, #FF6B2C 0%, transparent 68%)",
          animationDelay: "-8s",
        }}
      />
      <div
        className="aurora absolute bottom-[4%] left-[26%] h-[40vw] w-[40vw] rounded-full opacity-[0.09] blur-[130px]"
        style={{
          background: "radial-gradient(circle, #FF3D77 0%, transparent 68%)",
          animationDelay: "-15s",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 0%, transparent 30%, rgba(7,6,6,0.75) 100%)",
        }}
      />
    </div>
  );
}
