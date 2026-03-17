import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { products } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Shop",
};

export default function ShopPage() {
  return (
    <>
      <PageIntro
        eyebrow="Gym shop"
        title="Training gear and merch for fight week or everyday wear."
        description="Our in-gym shop keeps it simple: quality staples, practical training gear, and gift-ready class packs for new boxers."
      />

      <section className="page-section">
        <div className="content-grid">
          <div className="shop-banner">
            <p className="eyebrow">Shop note</p>
            <h2>Pick up in person or reserve by email.</h2>
            <p className="lede compact">
              We keep stock moving in the gym, so the fastest way to reserve an
              item is to email{" "}
              <a href="mailto:shop@bakerstreetboxing.com">
                shop@bakerstreetboxing.com
              </a>{" "}
              before your next class.
            </p>
          </div>

          <div className="shop-grid" style={{ marginTop: "1.5rem" }}>
            {products.map((product) => (
              <article className="card" key={product.name}>
                <p className="card-kicker">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="shop-meta">
                  <strong>{product.price}</strong>
                  <span>Reserve in gym</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
