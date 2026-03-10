import React, { useState } from "react";
import "./App.css";

function App() {

const products = [
{ id: 1, name: "Laptop", category: "Electronics", price: 900000 },
{ id: 2, name: "Headphones", category: "Electronics", price: 2000 },
{ id: 3, name: "T-shirt", category: "Clothing", price: 800 },
{ id: 4, name: "Shoes", category: "Clothing", price: 2500 },
{ id: 5, name: "Coffee Mug", category: "Home", price: 300 }
];

const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");

const filteredProducts = products.filter((product) => {

const matchesSearch =
product.name.toLowerCase().includes(search.toLowerCase());

const matchesCategory =
category === "All" || product.category === category;

return matchesSearch && matchesCategory;

});

return (
<div className="container">

<h1>🛍 Product Search & Category Filter</h1>

<div className="controls">

<input
type="text"
placeholder="Search product..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>

<select
value={category}
onChange={(e) => setCategory(e.target.value)}
>

<option value="All">All</option>
<option value="Electronics">Electronics</option>
<option value="Clothing">Clothing</option>
<option value="Home">Home</option>

</select>

</div>

<h2>Products</h2>

<div className="product-list">

{filteredProducts.length === 0 ? (

<p className="no-product">No products found</p>

) : (

filteredProducts.map((product) => (

<div className="product-card" key={product.id}>

<h3>{product.name}</h3>
<p>{product.category}</p>
<span>₹{product.price}</span>

</div>

))

)}

</div>

</div>
);
}

export default App;