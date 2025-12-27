import React, { useEffect, useRef } from "react";

const ParticleRing = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animationFrameId;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = 400; // Fixed height for the container
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        // Particle settings
        const particleCount = 600;
        const particles = [];
        const colors = ["#ec4899", "#d946ef", "#a855f7", "#ffffff"]; // Pink, Fuschia, Purple, White

        class Particle {
            constructor() {
                this.reset();
                // Start at random angle to distribute spread immediately
                this.angle = Math.random() * Math.PI * 2;
            }

            reset() {
                // Torus/Ring shape logic
                // Random radius within a band
                this.radius = 100 + Math.random() * 60;
                this.x = canvas.width / 2;
                this.y = canvas.height / 2;
                this.speed = 0.005 + Math.random() * 0.01;
                this.size = Math.random() * 2.5;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = Math.random() * 0.8 + 0.2;

                // 3D Tilt simulation
                this.tilt = Math.PI / 3; // Tilt the ring
            }

            update() {
                this.angle += this.speed;

                // Simple 2D orbit
                // To simulate the 3D ring effect seen in the image (tilted circle)
                // x = center + r * cos(angle)
                // y = center + r * sin(angle) * tiltFactor

                const tiltFactor = 0.4; // Flattens the circle into an ellipse

                this.x = canvas.width / 2 + Math.cos(this.angle) * this.radius;
                this.y = canvas.height / 2 + Math.Sin(this.angle) * this.radius * tiltFactor;

                // Add some "wobble" or vertical float for organic feel
                // this.y += Math.sin(Date.now() * 0.001 + this.radius) * 2;
            }

            // Fix method name typo above in update if copy-pasting standard logic, handled below correctly
            updatePosition() {
                this.angle += this.speed;
                const tiltFactor = 0.5;

                this.x = canvas.width / 2 + Math.cos(this.angle) * this.radius;
                this.y = canvas.height / 2 + Math.sin(this.angle) * this.radius * tiltFactor;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;

                // Depth simulation: fade particles "behind" (y is higher or lower depending on perspective, or based on angle)
                // Simple alpha
                ctx.globalAlpha = this.opacity;
                ctx.fill();
                ctx.globalAlpha = 1.0;
            }
        }

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Optional: Add a subtle glow/blur to everything
            // ctx.filter = 'blur(1px)'; // Can be expensive performance-wise

            particles.forEach((p) => {
                p.updatePosition();
                p.draw();
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div style={{ width: "100%", display: "flex", justifyContent: "center", background: "transparent" }}>
            <canvas ref={canvasRef} style={{ maxWidth: "100%" }} />
        </div>
    );
};

export default ParticleRing;
