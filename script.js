
document.addEventListener("DOMContentLoaded", function () {

    // GLITTER BURST ANIMATION
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";

    document.body.appendChild(canvas);

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particles = [];
    const colors = ["#36d9c0", "#ffffff", "#8fffee", "#a7c9c7"];

    for (let i = 0; i < 180; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 2;

        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 2.5 + 0.5,
            alpha: 1,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    let frame = 0;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= 0.012;
            p.vx *= 0.985;
            p.vy *= 0.985;

            ctx.globalAlpha = Math.max(p.alpha, 0);
            ctx.shadowBlur = 12;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        frame++;

        if (frame < 85) {
            requestAnimationFrame(animate);
        } else {
            canvas.remove();
            window.removeEventListener("resize", resizeCanvas);
        }
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        animate();
    } else {
        canvas.remove();
    }

});
