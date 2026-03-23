import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Upload Your Resume", desc: "Drop your PDF or Word doc. Our parser extracts every detail instantly — no manual re-entry needed.", icon: "📤" },
  { num: "02", title: "AI Deep Scan", desc: "We run your resume through our model trained on thousands of real ATS algorithms and recruiter patterns.", icon: "🔍" },
  { num: "03", title: "Color-Coded Feedback", desc: "See exactly what's working (green), what's solid (orange), and what needs fixing (red) — section by section.", icon: "🎨" },
  { num: "04", title: "One-Click Optimize", desc: "Accept AI rewrites, inject missing keywords, and fix structural gaps in seconds. Export a polished PDF.", icon: "⚡" },
];

const HowItWorks = () => {

  // 🌙 ARC POSITIONS (balanced `)` shape)
  const positions = steps.map((_, i) => {
  const radius = 360;
  const centerX = 600;
  const centerY = 300;
 const angle = (-100 + i * 70) * (Math.PI / 180);

  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  };
});

  return (
    <section
      id="how"
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: "#0c0e15" }}
    >
      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5"
            style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#fcd34d" }}>
            The Process
          </span>
        </motion.div>

        {/* MAIN ARC CONTAINER */}
        <div className="relative w-full max-w-[1200px] h-[600px] mx-auto">

          {/* 🔥 CENTER TEXT (inside curve) */}
          <div
            className="absolute left-[40%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 max-w-sm"
            style={{ textShadow: "0 0 20px rgba(245,158,11,0.25)" }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              From upload to <br />
              <span className="text-amber-400">offer letter.</span>
            </h2>

            <p className="mt-4 text-sm text-slate-400">
              We've collapsed ATS optimization into a process that takes under 5 minutes.
            </p>
          </div>

          {/* 🔥 CURVED ARROWS */}
          <svg className="absolute w-full h-full pointer-events-none">
  <defs>
    <marker
      id="arrow"
      markerWidth="8"
      markerHeight="8"
      refX="6"
      refY="4"
      orient="auto"
    >
      <path d="M0,0 L8,4 L0,8 Z" fill="#60a5fa" />
    </marker>
  </defs>

  {positions.slice(0, -1).map((p, i) => {
  const next = positions[i + 1];

  // 👉 direction vector
  const dx = next.x - p.x;
  const dy = next.y - p.y;

  const length = Math.sqrt(dx * dx + dy * dy);

  // 👉 normalize
  const ux = dx / length;
  const uy = dy / length;

  // 👉 spacing from box (IMPORTANT)
  const offset = 90; // tweak based on card size

  const startX = p.x + ux * offset;
  const startY = p.y + uy * offset;

  const endX = next.x - ux * offset;
  const endY = next.y - uy * offset;

  // 👉 curve control point
  const curveStrength = 100;

  const cx = (startX + endX) / 2 + (uy * curveStrength);
  const cy = (startY + endY) / 2 + (-ux * curveStrength);

  const path = `M ${startX} ${startY} Q ${cx} ${cy} ${endX} ${endY}`;

  return (
    <motion.path
      key={i}
      d={path}
      stroke="#60a5fa"
      strokeWidth="2"
      fill="none"
      markerEnd="url(#arrow)"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      transition={{
        delay: i * 0.4,
        duration: 0.7,
        ease: "easeInOut"
      }}
      style={{
        filter: "drop-shadow(0 0 6px rgba(96,165,250,0.8))"
      }}
    />
  );
})}
</svg>
          {/* 🔥 STEPS */}
          {steps.map((s, i) => {
            const { x, y } = positions[i];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.25 }}
                whileHover={{ x: -6 }}
                className="absolute w-72 p-6 rounded-xl transition-all duration-300"
                style={{
                  left: x,
                  top: y,
                  transform: "translate(-50%, -50%)",
                  background: "#07080c",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-xl">{s.icon}</div>
                  <div>
                    <div className="text-[10px] text-slate-500">{s.num}</div>
                    <h3 className="text-white font-bold text-sm">{s.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;