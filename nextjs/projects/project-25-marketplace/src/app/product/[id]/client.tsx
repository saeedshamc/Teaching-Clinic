"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product, Review } from "@/lib/marketplace";

const CART_KEY = "marketplace-cart";
const REVIEWS_KEY = "marketplace-reviews";

export function ProductClient({ product }: { product: Product }) {
  const router = useRouter();
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState<Review[]>(product.reviews);

  function addToCart() {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) ?? "[]");
    const existing = cart.find((i: any) => i.productId === product.id);
    if (existing) existing.qty += qty;
    else cart.push({ productId: product.id, qty });
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    router.push("/cart");
  }

  function submitReview() {
    if (!reviewText.trim()) return;
    const review: Review = {
      id: Date.now(), author: "شما", rating, text: reviewText,
      date: new Date().toISOString().slice(0, 10),
    };
    const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) ?? "[]");
    all.push({ productId: product.id, ...review });
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(all));
    setReviews((p) => [...p, review]);
    setReviewText("");
  }

  return (
    <div className="product-detail">
      <div className="gallery">
        <img src={product.images[imgIdx]} alt={product.title} className="main-img" />
        <div className="thumbs">
          {product.images.map((img, i) => (
            <img key={i} src={img} alt="" className={i === imgIdx ? "active" : ""} onClick={() => setImgIdx(i)} />
          ))}
        </div>
      </div>

      <div className="product-info">
        <span className="cat">{product.category}</span>
        <h1>{product.title}</h1>
        <div className="rating">⭐ {product.rating} ({reviews.length} نظر)</div>
        <p className="desc">{product.description}</p>
        <div className="price-big">{product.price.toLocaleString()} تومان</div>
        <div className="stock">{product.stock > 0 ? `${product.stock} عدد موجود` : "ناموجود"}</div>

        <div className="buy-box">
          <div className="qty">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <button className="add-cart" onClick={addToCart} disabled={product.stock === 0}>افزودن به سبد</button>
        </div>

        <div className="seller-info">
          <span>فروشنده: <strong>{product.seller}</strong></span>
        </div>
      </div>

      <div className="reviews-section">
        <h2>نظرات ({reviews.length})</h2>
        <div className="review-form">
          <div className="stars">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} className={s <= rating ? "active" : ""} onClick={() => setRating(s)}>★</button>
            ))}
          </div>
          <textarea placeholder="نظر شما..." value={reviewText} onChange={(e) => setReviewText(e.target.value)} />
          <button onClick={submitReview}>ثبت نظر</button>
        </div>
        {reviews.map((r) => (
          <div key={r.id} className="review">
            <div className="review-head">
              <strong>{r.author}</strong>
              <span className="stars-display">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
              <span className="date">{r.date}</span>
            </div>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
