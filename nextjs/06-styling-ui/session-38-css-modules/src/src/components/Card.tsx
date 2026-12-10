"use client";

import styles from "./Card.module.css";
import { useState } from "react";

interface CardProps {
  title: string;
  description: string;
}

export function Card({ title, description }: CardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      <button
        className={`${styles.button} ${liked ? styles.primary : styles.secondary}`}
        onClick={() => setLiked(!liked)}
      >
        {liked ? "Liked!" : "Like"}
      </button>
    </div>
  );
}
