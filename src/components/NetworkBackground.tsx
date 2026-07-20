import { useEffect, useRef } from 'react';

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      pulseSpeed: number;
      pulsePhase: number;
    }

    const nodes: Node[] = [];
    const maxNodes = Math.min(60, Math.floor((width * height) / 18000)); // Dynamic node count based on screen size
    const mouse = { x: -1000, y: -1000, radius: 150 };

    // Initialize nodes
    for (let i = 0; i < maxNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
        color: Math.random() > 0.8 ? '#ff5c00' : '#00f0ff', // High-contrast orange or electric blue
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint underlying network grid lines
      ctx.strokeStyle = 'rgba(15, 32, 67, 0.2)';
      ctx.lineWidth = 0.5;

      // Update and draw nodes
      nodes.forEach((node) => {
        // Move nodes
        node.x += node.vx;
        node.y += node.vy;

        // Bounce on borders
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Clamp inside bounds
        node.x = Math.max(0, Math.min(width, node.x));
        node.y = Math.max(0, Math.min(height, node.y));

        // Interactive mouse attraction
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          node.x -= (dx / dist) * force * 0.6;
          node.y -= (dy / dist) * force * 0.6;
        }

        // Pulse effect
        node.pulsePhase += node.pulseSpeed;
        const sizeMultiplier = 1 + Math.sin(node.pulsePhase) * 0.4;

        // Draw individual glowing node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * sizeMultiplier, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = node.color === '#ff5c00' ? 8 : 12;
        ctx.shadowColor = node.color;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for line draws
      });

      // Draw connecting lines based on distance
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);

          if (dist < 120) {
            const alpha = (120 - dist) / 120;
            // Line color is gradient or average of connected nodes
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);

            if (n1.color === '#ff5c00' || n2.color === '#ff5c00') {
              ctx.strokeStyle = `rgba(255, 92, 0, ${alpha * 0.18})`;
            } else {
              ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.15})`;
            }

            ctx.lineWidth = alpha * 1.2;
            ctx.stroke();
          }
        }
      }

      // Draw active connection wires to mouse cursor
      nodes.forEach((node) => {
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.hypot(dx, dy);

        if (dist < mouse.radius - 20) {
          const alpha = (mouse.radius - dist) / mouse.radius;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.15})`;
          ctx.lineWidth = alpha * 0.8;
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
        resizeObserver.unobserve(canvas);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto opacity-70"
    />
  );
}
