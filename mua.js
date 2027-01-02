// FITUR DOTS SLIDE
const carousel = document.getElementById("carousel");
const slides = document.querySelectorAll(".slide");
const dotsBox = document.getElementById("dots");

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "h-2 w-2 rounded-full bg-white/50 transition-all duration-300";
  dot.onclick = () => carousel.scrollTo({ left: i * carousel.clientWidth, behavior: "smooth" });
  dotsBox.appendChild(dot);
});

const dots = dotsBox.children;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const aktif = [...slides].indexOf(entry.target);
      [...dots].forEach((dot, i) => {
        dot.className = i === aktif
        ? "h-2 w-4 rounded-full bg-accent-gold transition-all duration-300"
        : "h-1 w-1 rounded-full bg-white/50 transition-all duration-300";
        });
      }
    });
  }, { root: carousel, threshold: 0.6 });

    slides.forEach((slide) => observer.observe(slide));




// FITUR ZOOM IN OUT FOR IMG
const pFoto = document.querySelectorAll('.zoomable');

pFoto.forEach((foto) => {
  foto.addEventListener('click', () => {
    const fZoom = foto.classList.contains('scale-110');
    
    pFoto.forEach(f => f.classList.remove('scale-110'));
    
    if(!fZoom){
      foto.classList.add('scale-110')
    }
  });
});
