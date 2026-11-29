"use client";

import { useState, useEffect } from "react";

export default function FavoriteButton({ productId }) {
    const [isFavorite, setIsFavorite] = useState(false);

    const storageKey = `favorite-${productId}`;

    useEffect(() => {
        const savedFavorite = localStorage.getItem(storageKey);

        setIsFavorite(savedFavorite === "true");
    }, [storageKey]);

    const toggleFavorite = () => {
        const newValue = !isFavorite;

        setIsFavorite(newValue);

        localStorage.setItem(
            storageKey,
            String(newValue)
        );
    };

    return (
        <button
            onClick={toggleFavorite}
            aria-pressed={isFavorite}
            className={`favorite-button ${
                isFavorite ? "active" : ""
            }`}
        >
            {isFavorite
                ? "♥ Added to Favorites"
                : "♡ Add to Favorite"}
        </button>
    );
}