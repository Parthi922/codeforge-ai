import React, { useEffect, useRef } from "react";

export default function Background3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle definition
    interface Particle {
      x: number;
      y: number;
      z: number;
      size: number;
      color: string;
      speedZ: number;
    }

    const particles: Particle[] = [];
    const particleCount = 75;

    // Grid nodes for a rotating 3D wireframe mesh
    interface GridNode {
      x: number;
      y: number;
      z: number;
    }

    const gridNodes: GridNode[] = [];
    const gridSize = 4; // 4x4 grid of points
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        gridNodes.push({
          x: (x - (gridSize - 1) / 2) * 260,
          y: (y - (gridSize - 1) / 2) * 260,
          z: (Math.sin(x * 1.5) + Math.cos(y * 1.5)) * 60,
        });
      }
    }

    // Initialize stars/particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 1000 + 100,
        size: Math.random() * 1.5 + 0.5,
        color: i % 4 === 0 ? "rgba(99, 102, 241, 0.45)" : i % 3 === 0 ? "rgba(56, 189, 248, 0.3)" : "rgba(255, 255, 255, 0.15)",
        speedZ: Math.random() * 0.8 + 0.2,
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.08;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.08;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    let angleX = 0.0006;
    let angleY = 0.0004;

    const render = () => {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric grid or gradient glow in background
      const grad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height));
      grad.addColorStop(0, "rgba(23, 27, 48, 0.4)");
      grad.addColorStop(0.5, "rgba(9, 13, 22, 0.7)");
      grad.addColorStop(1, "rgba(5, 7, 12, 1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Interpolate mouse movement
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const fov = 350; // Field of View
      const cx = width / 2 + mouseX;
      const cy = height / 2 + mouseY;

      // Draw the rotating 3D wireframe mesh in the center background
      ctx.strokeStyle = "rgba(99, 102, 241, 0.06)";
      ctx.lineWidth = 1;

      // Update grid nodes rotation
      gridNodes.forEach((node) => {
        // Rotate around X axis
        const y1 = node.y * Math.cos(angleX) - node.z * Math.sin(angleX);
        const z1 = node.y * Math.sin(angleX) + node.z * Math.cos(angleX);
        
        // Rotate around Y axis
        const x2 = node.x * Math.cos(angleY) - z1 * Math.sin(angleY);
        const z2 = node.x * Math.sin(angleY) + z1 * Math.cos(angleY);

        node.x = x2;
        node.y = y1;
        node.z = z2;
      });

      // Render lines between nearest grid nodes
      for (let i = 0; i < gridNodes.length; i++) {
        const nodeA = gridNodes[i];
        // Project node A
        const scaleA = fov / (fov + nodeA.z + 500);
        const projXA = nodeA.x * scaleA + width / 2 + mouseX * 0.3;
        const projYA = nodeA.y * scaleA + height / 2 + mouseY * 0.3;

        // Draw connections to neighboring grid points
        if (i % gridSize < gridSize - 1) {
          const nodeB = gridNodes[i + 1];
          const scaleB = fov / (fov + nodeB.z + 500);
          const projXB = nodeB.x * scaleB + width / 2 + mouseX * 0.3;
          const projYB = nodeB.y * scaleB + height / 2 + mouseY * 0.3;
          ctx.beginPath();
          ctx.moveTo(projXA, projYA);
          ctx.lineTo(projXB, projYB);
          ctx.stroke();
        }

        if (Math.floor(i / gridSize) < gridSize - 1) {
          const nodeC = gridNodes[i + gridSize];
          const scaleC = fov / (fov + nodeC.z + 500);
          const projXC = nodeC.x * scaleC + width / 2 + mouseX * 0.3;
          const projYC = nodeC.y * scaleC + height / 2 + mouseY * 0.3;
          ctx.beginPath();
          ctx.moveTo(projXA, projYA);
          ctx.lineTo(projXC, projYC);
          ctx.stroke();
        }
      }

      // Draw drifting 3D space particles
      particles.forEach((p) => {
        p.z -= p.speedZ;

        // Reset particle if it flies past the camera/screen
        if (p.z <= 0) {
          p.z = 1000;
          p.x = (Math.random() - 0.5) * width * 1.5;
          p.y = (Math.random() - 0.5) * height * 1.5;
        }

        // Project coordinate to 2D
        const scale = fov / p.z;
        const screenX = p.x * scale + cx;
        const screenY = p.y * scale + cy;

        if (screenX >= 0 && screenX <= width && screenY >= 0 && screenY <= height) {
          const depthAlpha = Math.max(0, Math.min(1, 1 - p.z / 1000));
          ctx.beginPath();
          ctx.arc(screenX, screenY, p.size * scale * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = depthAlpha * 0.7;
          ctx.fill();
          ctx.globalAlpha = 1.0;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10"
    />
  );
}
