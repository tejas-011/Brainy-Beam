import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const reviews = [
  { quote: "The brown butter cookies are dangerously good. I came in for one and left with a box. No regrets whatsoever.", name: "Mia R.", detail: "COOKIE CONNOISSEUR" },
  { quote: "You can taste how much care goes into everything. The perfect little bakery for a very imperfect Tuesday.", name: "Jordan L.", detail: "REGULAR SINCE 2021" },
  { quote: "Ordered the celebration cake for my mum and she said it was the best she'd ever had. That says everything.", name: "Priya S.", detail: "HAPPY CAKE PERSON" },
];

export default function ReviewsSlider() {
  const [active, setActive] = useState(0);
  const review = reviews[active];
  const move = (direction) => setActive((active + direction + reviews.length) % reviews.length);
  return (
    <section className="reviews" id="reviews" aria-label="Customer reviews">
      <div className="reviews-inner">
        <div className="review-label"><span>THE SWEETEST WORDS</span><span className="review-rating"><Star size={14} fill="currentColor" /> 5.0 <small>from our lovely people</small></span></div>
        <blockquote key={active} aria-live="polite" aria-atomic="true">“{review.quote}”</blockquote>
        <div className="review-footer">
          <div><b>{review.name}</b><span>{review.detail}</span></div>
          <div className="review-controls">
            <span>0{active + 1} <i /> 0{reviews.length}</span>
            <button onClick={() => move(-1)} aria-label="Previous review"><ArrowLeft size={17} /></button>
            <button onClick={() => move(1)} aria-label="Next review"><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
