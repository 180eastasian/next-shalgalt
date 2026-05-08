"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));

    setFavorites(JSON.parse(localStorage.getItem("favorites")) || []);
  }, []);

  const toggleFavorite = (id) => {
    let updated;

    if (favorites.includes(id)) {
      updated = favorites.filter((item) => item !== id);
    } else {
      updated = [...favorites, id];
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="products">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} width="100" height="100" />

          <h3>{product.title}</h3>

          <p>${product.price}</p>

          <button onClick={() => toggleFavorite(product.id)}>
            {favorites.includes(product.id) ? "★" : "☆"}
          </button>

          <br />

          <Link href={`/product/${product.id}`}>Detail</Link>
        </div>
      ))}
    </div>
  );
}
