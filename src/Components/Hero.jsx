
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export default function PixlBioBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const particlesRef = useRef([]);
  const linesRef = useRef([]);
  const dimRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    class Particle {
      constructor(x, y, isCore) {
        this.x = x; this.y = y; this.ox = x; this.oy = y;
        this.vx = 0; this.vy = 0; this.isCore = isCore;
        this.size = isCore ? Math.random() * 2 + 1 : Math.random() * 1.5 + 0.5;
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
      }
      update(mx, my) {
        const dx = mx - this.x, dy = my - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const force = Math.max(0, 150 - dist) / 150;
        if (dist < 150) { this.vx -= (dx / dist) * force * 2; this.vy -= (dy / dist) * force * 2; }
        this.vx += (this.ox - this.x) * 0.03; this.vy += (this.oy - this.y) * 0.03;
        this.vx *= 0.92; this.vy *= 0.92; this.x += this.vx; this.y += this.vy;
        this.pulse += this.pulseSpeed;
      }
      draw(ctx) {
        const glow = 0.5 + Math.sin(this.pulse) * 0.3;
        const alpha = this.isCore ? 0.9 : 0.4 + glow * 0.3;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * (1 + glow * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = this.isCore ? `rgba(255,20,147,${alpha})` : `rgba(218,112,214,${alpha * 0.6})`;
        ctx.fill();
        if (this.isCore) {
          ctx.beginPath(); ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
          g.addColorStop(0, `rgba(255,20,147,${0.3 * glow})`); g.addColorStop(1, 'rgba(255,20,147,0)');
          ctx.fillStyle = g; ctx.fill();
        }
      }
    }

    class FlowLine {
      constructor(w, h) { this.w = w; this.h = h; this.reset(); }
      reset() {
        this.x = this.w * 0.3 + Math.random() * this.w * 0.7; this.y = Math.random() * this.h;
        this.length = 50 + Math.random() * 150; this.speed = 1 + Math.random() * 2;
        this.angle = Math.PI + (Math.random() - 0.5) * 0.5; this.width = 0.3 + Math.random() * 0.7;
        this.alpha = 0.1 + Math.random() * 0.3; this.hue = 300 + Math.random() * 30;
      }
      update(mx, my) {
        const dx = mx - this.x, dy = my - this.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) { const force = (200 - dist) / 200; this.angle += (Math.atan2(dy, dx) - this.angle) * force * 0.1; }
        this.x += Math.cos(this.angle) * this.speed; this.y += Math.sin(this.angle) * this.speed;
        if (this.x < -50 || this.x > this.w + 50 || this.y < -50 || this.y > this.h + 50) { this.reset(); this.x = this.w + 50; }
      }
      draw(ctx) {
        const ex = this.x - Math.cos(this.angle) * this.length, ey = this.y - Math.sin(this.angle) * this.length;
        const g = ctx.createLinearGradient(this.x, this.y, ex, ey);
        g.addColorStop(0, `hsla(${this.hue},100%,60%,${this.alpha})`); g.addColorStop(1, `hsla(${this.hue},100%,60%,0)`);
        ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(ex, ey); ctx.strokeStyle = g; ctx.lineWidth = this.width; ctx.stroke();
      }
    }

    const init = () => {
      const w = dimRef.current.w, h = dimRef.current.h;
      particlesRef.current = []; linesRef.current = [];
      const cx = w * 0.75, cy = h * 0.5, r = Math.min(w, h) * 0.35;
      for (let i = 0; i < 400; i++) {
        const theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1), pr = r * (0.3 + Math.random() * 0.7);
        particlesRef.current.push(new Particle(cx + pr * Math.sin(phi) * Math.cos(theta), cy + pr * Math.sin(phi) * Math.sin(theta) * 0.8, true));
      }
      for (let i = 0; i < 200; i++) {
        const theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
        particlesRef.current.push(new Particle(cx + r * Math.sin(phi) * Math.cos(theta), cy + r * Math.sin(phi) * Math.sin(theta) * 0.8, false));
      }
      for (let i = 0; i < 100; i++) particlesRef.current.push(new Particle(Math.random() * w, Math.random() * h, false));
      for (let i = 0; i < 80; i++) linesRef.current.push(new FlowLine(w, h));
    };

    const resize = () => {
      const w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
      dimRef.current = { w, h }; init();
    };

    const drawConnections = () => {
      const particles = particlesRef.current, maxDist = 60;
      for (let i = 0; i < particles.length; i++) {
        if (!particles[i].isCore) continue;
        for (let j = i + 1; j < particles.length; j++) {
          if (!particles[j].isCore) continue;
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,20,147,${(1 - dist / maxDist) * 0.3})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
    };

    const drawGrid = () => {
      const { w, h } = dimRef.current;
      ctx.strokeStyle = 'rgba(138,43,226,0.05)'; ctx.lineWidth = 0.5;
      for (let x = 0; x < w; x += 50) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    };

    const animate = () => {
      const { w, h } = dimRef.current, m = mouseRef.current;
      ctx.fillStyle = 'rgba(10,0,16,0.15)'; ctx.fillRect(0, 0, w, h);
      m.px += (m.x - m.px) * 0.1; m.py += (m.y - m.py) * 0.1;
      drawGrid();
      linesRef.current.forEach(l => { l.update(m.px, m.py); l.draw(ctx); });
      drawConnections();
      particlesRef.current.forEach(p => { p.update(m.px, m.py); p.draw(ctx); });
      const g = ctx.createRadialGradient(w * 0.75, h * 0.5, 0, w * 0.75, h * 0.5, h * 0.6);
      g.addColorStop(0, 'rgba(255,20,147,0.03)'); g.addColorStop(0.5, 'rgba(138,43,226,0.02)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      animId = requestAnimationFrame(animate);
    };

    const handleMouse = (e) => { mouseRef.current.x = e.clientX; mouseRef.current.y = e.clientY; };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouse);
    resize(); animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', handleMouse); };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0010] overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full" />

      <nav className="fixed top-5 left-1/2 -translate-x-1/2 bg-white rounded-full px-8 py-3 flex items-center gap-8 z-50">
        <span className="font-bold text-lg">pixlbio</span>
        <a href="#" className="text-gray-700 text-sm hover:text-gray-900">Platform</a>
        <a href="#" className="text-gray-700 text-sm hover:text-gray-900">pixCells</a>
        <a href="#" className="text-gray-700 text-sm hover:text-gray-900">pixCellPaint</a>
        <a href="#" className="text-gray-700 text-sm hover:text-gray-900">pixCellServices</a>
        <a href="#" className="text-gray-700 text-sm hover:text-gray-900">Resources</a>
        <a href="#" className="text-gray-700 text-sm hover:text-gray-900">About Us</a>
        <button className="bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm">Book a call</button>
      </nav>

      <div className="relative z-10 min-h-screen flex flex-col justify-center px-16">
        <h1 className="text-7xl lg:text-8xl font-bold leading-tight mb-8">
          <span className="italic bg-gradient-to-r from-pink-500 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Pixels In.
          </span>
          <br />
          <span className="text-white">Predictions Out.</span>
        </h1>

        <p className="text-white/70 text-lg max-w-xl leading-relaxed mb-10">
          Human iPSC-derived models + AI-driven phenomics — turning cellular
          images into actionable insight for drug discovery and safety assessment.
        </p>

        <div className="flex gap-4">
          <Link to="/book-call">
            <button className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-4 rounded-full text-base font-medium hover:opacity-90 transition-opacity">
              Book a call
            </button>
          </Link>
          <Link to="/about">
            <button className="bg-white/10 text-white px-8 py-4 rounded-full text-base font-medium border border-white/20 hover:bg-white/20 transition-colors">
              About Us
            </button>
          </Link>
        </div>
      </div>

      <div className="fixed right-1/4 top-1/2 -translate-y-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 z-20">
        <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
        Disease modelling
      </div>
    </div>
  );
}