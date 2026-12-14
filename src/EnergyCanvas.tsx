import React, { useEffect, useRef } from "react";

interface Props {
  scene: number;
}

export const EnergyCanvas: React.FC<Props> = ({ scene }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouse = { x: width / 2, y: height / 2 };
    let tick = 0;

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.7,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const palettes = [
      { wave: "rgba(45, 212, 191, 0.16)", node: "rgba(45, 212, 191, 0.55)" },
      { wave: "rgba(52, 211, 153, 0.18)", node: "rgba(52, 211, 153, 0.6)" },
      { wave: "rgba(56, 189, 248, 0.17)", node: "rgba(56, 189, 248, 0.55)" },
      { wave: "rgba(20, 184, 166, 0.18)", node: "rgba(94, 234, 212, 0.6)" },
      { wave: "rgba(16, 185, 129, 0.20)", node: "rgba(52, 211, 153, 0.65)" },
    ];

    const render = () => {
      tick += 0.014;
      ctx.clearRect(0, 0, width, height);
      const pal = palettes[scene % palettes.length];

      // Ondas senoidais fluidas representando potência & sinais
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        ctx.strokeStyle = pal.wave;
        ctx.lineWidth = w === 0 ? 1.6 : 1;
        for (let x = 0; x <= width; x += 18) {
          const distMouse = Math.abs(x - mouse.x);
          const boost = Math.max(0, 1 - distMouse / 320) * 26;
          const amp = (34 + w * 18 + boost) * Math.sin(tick * 0.7 + w);
          const y =
            height * (0.52 + w * 0.06) +
            Math.sin(x * (0.0035 + w * 0.001) + tick + w * 1.4) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Malha de nós conectivos reativa ao cursor
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxm = p.x - mouse.x;
        const dym = p.y - mouse.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 180) {
          ctx.beginPath();
          ctx.strokeStyle = "rgba(45, 212, 191, 0.18)";
          ctx.lineWidth = 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 130) * 0.09})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.fillStyle = pal.node;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
