document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Móvil Hamburguesa
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });
        
        // Cerrar menú al hacer clic en un enlace de sección
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('open');
            });
        });
    }

    // 2. Lógica del Carrusel de la Galería
    const track = document.getElementById('gallery-track');
    const prevBtn = document.getElementById('prev-gallery');
    const nextBtn = document.getElementById('next-gallery');

    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;

        function getVisibleImagesCount() {
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 1024) return 2;
            return 3;
        }

        function moveCarousel() {
            const images = track.querySelectorAll('.carousel-img');
            const totalImages = images.length;
            const visibleCount = getVisibleImagesCount();
            const maxIndex = totalImages - visibleCount;

            // Asegurar límites
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;

            const imgWidth = images[0].getBoundingClientRect().width;
            const gap = 20; // Correspondiente al gap de CSS
            
            // Cálculo del desplazamiento exacto
            const amountToMove = (imgWidth + gap) * currentIndex;
            track.style.transform = `translateX(-${amountToMove}px)`;
        }

        nextBtn.addEventListener('click', () => {
            const images = track.querySelectorAll('.carousel-img');
            const maxIndex = images.length - getVisibleImagesCount();
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; // Efecto bucle al llegar al final
            }
            moveCarousel();
        });

        prevBtn.addEventListener('click', () => {
            const images = track.querySelectorAll('.carousel-img');
            const maxIndex = images.length - getVisibleImagesCount();
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = maxIndex; // Ir al final si está al principio
            }
            moveCarousel();
        });

        // Adaptar dinámicamente si el usuario rota la pantalla o redimensiona
        window.addEventListener('resize', () => {
            moveCarousel();
        });
    }
});
