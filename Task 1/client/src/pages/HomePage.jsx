import { ArrowUpRight, Instagram } from "lucide-react";
import Header from "../components/Header.jsx";
import HeroCarousel from "../components/HeroCarousel.jsx";
import ValueCards from "../components/ValueCards.jsx";
import ReviewsSlider from "../components/ReviewsSlider.jsx";

const treats = [
  { name: "The Sunday Croissant", type: "FLAKY, BUTTERY, VERY FRENCH", price: "$4.50", image: "photo-1555507036-ab1f4038808a" },
  { name: "Brown Butter Cookie", type: "CHEWY MIDDLE, CRISP EDGES", price: "$3.75", image: "photo-1499636136210-6f4ee915583e" },
  { name: "Little Celebration Cake", type: "MADE FOR YOUR BIG MOMENT", price: "$38", image: "photo-1578985545062-69928b1d9587" },
];

export default function HomePage() {
  return (
    <>
      <div className="announcement">FRESH FROM THE OVEN, EVERY MORNING <span>✳</span> COME SAY HELLO <span>✳</span> GOOD THINGS TAKE TIME</div>
      <Header />
      <main>
        <HeroCarousel />
        <section className="bakes-section section-wrap" id="bakes">
          <div className="bakes-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Meet your <em>new favourites.</em></h2></div><a className="text-link" href="mailto:hello@threewhiskbakery.com">See the whole menu <ArrowUpRight size={16} /></a></div>
          <div className="treat-grid">
            {treats.map((treat, index) => (
              <article className="treat-card" key={treat.name}>
                <div className="treat-image"><img src={`https://images.unsplash.com/${treat.image}?auto=format&fit=crop&w=700&q=75`} alt={treat.name} loading="lazy" /><span>0{index + 1}</span></div>
                <div className="treat-meta"><div><h3>{treat.name}</h3><p>{treat.type}</p></div><b>{treat.price}</b></div>
              </article>
            ))}
          </div>
        </section>
        <ValueCards />
        <ReviewsSlider />
        <section className="visit section-wrap">
          <p className="eyebrow">YOUR TABLE'S WAITING</p>
          <h2>Come for a treat.<br /><em>Stay for a while.</em></h2>
          <a className="button button-dark" href="https://maps.google.com/?q=bakery" target="_blank" rel="noreferrer">Find our little bakery <ArrowUpRight size={16} /></a>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand" href="#"><span className="brand-mark">3<span>W</span></span><span className="brand-name">three whisk<small>BAKERY · EST. 2018</small></span></a>
        <span>Made fresh, shared with love. © {new Date().getFullYear()} Three Whisk Bakery</span>
        <a className="social-link" href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a>
      </footer>
    </>
  );
}
