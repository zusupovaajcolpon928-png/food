import React, { useState, useMemo } from "react";
import "./home.css";

import categories from "../data/categories";
import brands from "../data/brands";
import products from "../data/products";

export default function Home() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [activeTop, setActiveTop] = useState(null);

    const filteredProducts = useMemo(() => {
        let list = products.slice();

        if (selectedCategory) {
            list = list.filter((p) => p.category_id === selectedCategory);
        }

        if (activeTop === "Farm") {
            list = list.filter((p) => p.farm);
        }

        if (activeTop === "Bio") {
            list = list.filter((p) => p.bio);
        }

        if (activeTop === "Most Popular") {
            list.sort((a, b) => b.popularity - a.popularity);
        }

        if (activeTop === "Cheapest") {
            list.sort((a, b) => a.price - b.price);
        }

        return list;
    }, [selectedCategory, activeTop]);

    return (
        <div className="home">

            <h1 className="title">
                Fruits and vegetables
            </h1>

            <div className="topbar">
                <div className="filters">
                    <button
                        className={activeTop === "Most Popular" ? "active" : ""}
                        onClick={() => setActiveTop("Most Popular")}
                    >
                        Most Popular
                    </button>
                    <button
                        className={activeTop === "Cheapest" ? "active" : ""}
                        onClick={() => setActiveTop("Cheapest")}
                    >
                        Cheapest
                    </button>
                    <button
                        className={activeTop === "Farm" ? "active" : ""}
                        onClick={() => setActiveTop("Farm")}
                    >
                        Farm
                    </button>
                    <button
                        className={activeTop === "Bio" ? "active" : ""}
                        onClick={() => setActiveTop("Bio")}
                    >
                        Bio
                    </button>
                    <button onClick={() => { setActiveTop(null); setSelectedCategory(null); }}>
                        Reset
                    </button>
                </div>

                <div className="count">
                    428 Products
                </div>
            </div>

            <div className="shop">

                <div className="sidebar">

                    <h2>Categories</h2>

                    {categories.map((item, index) => (
                        <div
                            className={`side-item ${selectedCategory === index + 1 ? "selected" : ""}`}
                            key={index}
                            onClick={() => setSelectedCategory(index + 1)}
                            style={{ cursor: "pointer" }}
                        >
                            <span>{item.name}</span>
                            <span>{item.count}</span>
                        </div>
                    ))}

                    <h2>Brands</h2>

                    {brands.map((item, index) => (
                        <label key={index} className="brand">
                            <input type="checkbox" />
                            {item.name}
                        </label>
                    ))}

                    <h2>Rating</h2>

                    <div className="stars">★★★★★</div>
                    <div className="stars">★★★★☆</div>
                    <div className="stars">★★★☆☆</div>
                    <div className="stars">★★☆☆☆</div>

                </div>

                <div className="products">

                    {filteredProducts.map((item) => (
                        <div className="card" key={item.id}>

                            <img src={item.image} alt={item.title} />

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                            <div className="rating">{Array.from({ length: 5 }).map((_, i) => (
                                <span key={i}>{i < Math.round((item.popularity / 20)) ? '★' : '☆'}</span>
                            ))}</div>

                            <div className="price">${item.price}</div>

                            <div className="old-price">${item.oldPrice}</div>

                            <button>Buy now</button>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}