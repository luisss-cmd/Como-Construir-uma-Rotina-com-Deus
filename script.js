document.addEventListener("DOMContentLoaded", () => {
    
    // --- LÓGICA PARA O FUNDO DE ESTRELAS ---
    const canvas = document.getElementById('starfield');
    if (canvas) {
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const numStars = 200;
        const stars = [];

        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random(),
                // VELOCIDADE AUMENTADA: O valor foi alterado de 0.01 para 0.04
                alphaChange: (Math.random() - 0.5) * 0.04 
            });
        }

        function drawStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            stars.forEach(star => {
                // Atualiza a opacidade
                star.alpha += star.alphaChange;
                if (star.alpha <= 0 || star.alpha >= 1) {
                    star.alphaChange *= -1; // Inverte a direção do fade
                }

                // Desenha a estrela
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
                ctx.fill();
            });

            requestAnimationFrame(drawStars);
        }

        drawStars();
    }


    // --- LÓGICA PARA ANIMAÇÃO DE FADE-IN DAS SEÇÕES ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    fadeElements.forEach(element => {
        observer.observe(element);
    });
});
