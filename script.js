document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONTROL DE VIDEO (VOLUMEN) ---
    const video = document.getElementById('mainVideo');
    const muteBtn = document.getElementById('muteBtn');
    const volumeSlider = document.getElementById('volumeSlider');

    // Inicializar volumen a 0 (para empezar sin molestar, aunque el usuario puede subirlo)
    video.volume = 0; 

    // Botón Silencio / Sonido
    muteBtn.addEventListener('click', () => {
        if (video.muted) {
            video.muted = false;
            // Si el volumen estaba a 0, subirlo un poco al activar
            if(video.volume === 0) { 
                video.volume = 0.5; 
                volumeSlider.value = 0.5;
            }
            muteBtn.innerText = "SONIDO: ON";
        } else {
            video.muted = true;
            muteBtn.innerText = "SONIDO: OFF";
        }
    });

    // Slider de Volumen
    volumeSlider.addEventListener('input', (e) => {
        const value = e.target.value;
        video.volume = value;
        video.muted = false; // Si mueves el slider, quitas el mute
        
        if(value == 0) {
            muteBtn.innerText = "SONIDO: OFF";
        } else {
            muteBtn.innerText = "SONIDO: ON (" + Math.round(value * 100) + "%)";
        }
    });


    // --- 2. CURSOR PERSONALIZADO ---
    const cursor = document.getElementById('cursor');
    const body = document.body;
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    const interactables = document.querySelectorAll('a, button, input, .hover-trigger');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => body.classList.remove('hovering'));
    });


    // --- 3. PESTAÑAS ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const contents = document.querySelectorAll('.tab-content');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            navButtons.forEach(b => b.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.getAttribute('data-target')).classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });


    // --- 4. CARRUSEL ---
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    window.moveSlide = function(n) {
        slides[slideIndex].classList.remove('active-slide');
        slideIndex += n;
        if (slideIndex >= slides.length) slideIndex = 0;
        if (slideIndex < 0) slideIndex = slides.length - 1;
        slides[slideIndex].classList.add('active-slide');
    }
});