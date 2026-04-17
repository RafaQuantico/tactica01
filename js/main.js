// main.js - JS Logic with GSAP V2 + Horizontal Scroll

document.addEventListener('DOMContentLoaded', () => {

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 1. SIMPLE FADE UP REVEALS
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        gsap.fromTo(el, 
            { y: 50, opacity: 0 },
            {
                y: 0, 
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", 
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // 2. IMAGE REVEAL (Hero Parallax Effect)
    gsap.fromTo('.reveal-img img', 
        { scale: 1.2 }, 
        { 
            scale: 1, 
            duration: 2, 
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.reveal-img',
                start: "top bottom",
                toggleActions: "play none none reverse"
            }
        });

    // 3. SPLIT TEXT ANIMATION ANIMATING WORDS
    const splitTexts = document.querySelectorAll('.split-text');
    
    splitTexts.forEach(el => {
        let html = el.innerHTML;
        let cleanHtml = html.replace(/\n/g, '').trim();
        const wordsArray = cleanHtml.split(' ');
        let newHtml = '';
        
        wordsArray.forEach(word => {
            if(word.includes('<br>')) {
                newHtml += '<br>';
            } else if (word !== '') {
                newHtml += `<span style="display:inline-block; overflow:hidden;"><span class="gsap-word" style="display:inline-block;">${word}</span></span> `;
            }
        });
        
        el.innerHTML = newHtml;

        gsap.fromTo(el.querySelectorAll('.gsap-word'), 
            { y: '100%' }, 
            { 
                y: '0%', 
                duration: 1.2, 
                stagger: 0.05, 
                ease: "power4.out",
                delay: 0.2
            }
        );
    });

    // 4. MANIFESTO TEXT REVEAL (Color fill effect with Slate Blue)
    const manifestoText = document.querySelector('.manifesto-text');
    if (manifestoText) {
        const textContent = manifestoText.textContent;
        const words = textContent.split(' ');
        manifestoText.innerHTML = '';
        
        words.forEach(word => {
            const span = document.createElement('span');
            span.textContent = word + ' ';
            span.style.color = "var(--color-text-slate)";
            span.style.opacity = 0.2;
            span.classList.add('manifesto-word');
            manifestoText.appendChild(span);
        });

        gsap.to('.manifesto-word', {
            opacity: 1,
            stagger: 0.1,
            scrollTrigger: {
                trigger: manifestoText,
                start: "top 80%",
                end: "bottom 50%",
                scrub: true 
            }
        });
    }

    // 5. HORIZONTAL SCROLL GSAP (Para revelar equipo lateralmente con Scroll)
    const teamSection = document.querySelector('.team-horizontal-section');
    const teamTrack = document.getElementById('team-track');
    
    // Solo aplicar pin si no es dispositivo móvil pequeño
    if (teamSection && teamTrack && window.innerWidth > 992) {
        // Obtenemos el ancho extra que necesitamos desplazar
        const getScrollAmount = () => -(teamTrack.scrollWidth - window.innerWidth + 80);

        const tween = gsap.to(teamTrack, {
            x: getScrollAmount,
            ease: "none"
        });

        ScrollTrigger.create({
            trigger: teamSection,
            start: "top top",
            end: () => `+=${teamTrack.scrollWidth}`, // Pinea por la misma distancia que mide la caja a lo ancho
            pin: true,
            animation: tween,
            scrub: 1, // suavizado del drag/scroll
            invalidateOnRefresh: true
        });
    }

});
