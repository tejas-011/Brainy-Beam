import { Heart, Leaf, Wheat } from "lucide-react";

const values = [
  { icon: Wheat, number: "01", title: "The good stuff, always", text: "Real butter, honest ingredients, and absolutely no funny business." },
  { icon: Heart, number: "02", title: "Made with feeling", text: "Every batch is made by hand, with care you can taste in every bite." },
  { icon: Leaf, number: "03", title: "Small batch, big love", text: "We bake a little at a time, so every treat arrives at its happiest." },
];

export default function ValueCards() {
  return (
    <section className="values section-wrap" id="story">
      <div className="section-heading">
        <p className="eyebrow">A FEW THINGS WE BELIEVE</p>
        <h2>It’s the little things<br />that make it <em>lovely.</em></h2>
      </div>
      <div className="value-grid">
        {values.map(({ icon: Icon, number, title, text }) => (
          <article className="value-card" key={number}>
            <div className="value-top"><span>{number} / 03</span><Icon size={22} strokeWidth={1.5} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
