"use client";

import { use, useEffect, useState } from "react";

export default function Product({ params }) {
  const { id } = use(params);

  const [product, setProduct] = useState(null);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorite(favorites.includes(Number(id)));
  }, [id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let updated;

    if (favorites.includes(Number(id))) {
      updated = favorites.filter((item) => item !== Number(id));

      setFavorite(false);
    } else {
      updated = [...favorites, Number(id)];
      setFavorite(true);
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (!product) return <h1>Loading...</h1>;

  return (
    <div>
      <img src={product.image} width="250" height="250" />

      <h1>{product.title}</h1>

      <p>{product.description}</p>

      <h2>${product.price}</h2>

      <button onClick={toggleFavorite}>
        {favorite ? "★ Remove Favorite" : "☆ Add Favorite"}
      </button>
    </div>
  );
}
