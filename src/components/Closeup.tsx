import band from "../assets/art/candy-closeup.jpg";

/* One wide crop of a painting the shop already shows, so a visitor sees the surface before asking about it. */
export function Closeup() {
  return (
    <section className="section section--well" aria-labelledby="closeTitle">
      <div className="container">
        <h2 id="closeTitle">Close enough to see the glitter</h2>
        <figure className="closeup__fig">
          <img
            src={band}
            width={1464}
            height={628}
            loading="lazy"
            alt="Detail of Candy Static: thick neon paint in pink, red, yellow and green, a dark blue dot at the centre of a red flower, and a line of blue glitter."
          />
          <figcaption className="caption">Candy Static, acrylic and glitter on canvas</figcaption>
        </figure>
      </div>
    </section>
  );
}
