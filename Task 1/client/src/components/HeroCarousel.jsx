import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  {
    eyebrow: "A LITTLE JOY, FRESHLY BAKED",
    title: <>Good days<br />start with <em>good bakes.</em></>,
    copy: "Small-batch treats, made from scratch with the good stuff. Baked fresh, shared with love.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1100&q=70",
    alt: "Freshly baked croissants on a bakery tray",
    note: "BUTTER MAKES EVERYTHING BETTER",
  },
  {
    eyebrow: "MADE SLOW, SHARED OFTEN",
    title: <>A softer kind<br />of <em>sweet moment.</em></>,
    copy: "From our oven to your table: nostalgic favourites with a little Three Whisk magic.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1100&q=70",
    alt: "Decorated cupcakes ready to be enjoyed",
    note: "A LITTLE SOMETHING TO CELEBRATE",
  },
  {
    eyebrow: "YOUR NEW AFTERNOON RITUAL",
    title: <>One more bite<br />of <em>something lovely.</em></>,
    copy: "A warm cookie, a slow coffee, and absolutely nowhere else to be.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1100&q=70",
    alt: "Golden chocolate chip cookies fresh from the oven",
    note: "SOME DAYS NEED EXTRA CHOCOLATE",
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const slide = slides[active];
  const image700 = slide.image.replace("w=1100", "w=700").replace("q=70", "q=65");
  const move = (direction) => setActive((active + direction + slides.length) % slides.length);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Bakery highlights">
      <div className="hero-copy" key={active}>
        <p className="eyebrow"><span className="eyebrow-dot" />{slide.eyebrow}</p>
        <h1>{slide.title}</h1>
        <p className="hero-description">{slide.copy}</p>
        <a className="button button-dark" href="#bakes">Find your favourite <ArrowRight size={17} /></a>
        <div className="hero-bottom">
          <a href="#story"><ArrowDown size={16} /> A little about us</a>
          <div className="carousel-controls" aria-label="Carousel controls">
            <span>0{active + 1}<i />0{slides.length}</span>
            <button onClick={() => move(-1)} aria-label="Previous slide"><ArrowLeft size={17} /></button>
            <button onClick={() => move(1)} aria-label="Next slide"><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
      <div className="hero-image" key={`image-${active}`}>
        <img src={slide.image} srcSet={`${image700} 700w, ${slide.image} 1100w`} sizes="(max-width: 620px) 88vw, 46vw" alt={slide.alt} fetchpriority={active === 0 ? "high" : "auto"} />
        <span className="image-note">{slide.note}</span>
        <span className="hero-stamp">made<br />with<br /><b>♥</b></span>
      </div>
      <div className="hero-index">THREE WHISK — GOOD THINGS TAKE TIME</div>
    </section>
  );
}
