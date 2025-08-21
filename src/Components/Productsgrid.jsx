import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Productsgrid = () => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState("All Product");

    useEffect(() => {
        fetch("/products.json")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    const filteredProducts =
        filter === "All Product"
            ? products
            : products.filter((p) => p.category === filter);

    return (
        <div className=''>
            <section className="max-w-6xl mx-auto mt-20 px-4">
                <h2 className="text-3xl font-bold mb-8 text-center">
                    Explore Cutting-Edge Gadgets
                </h2>
                <div className="grid grid-cols-12 gap-6">
                    {/* Sidebar */}
                    <aside className="col-span-3 space-y-2">
                        {["All Product", "Laptops", "Phones", "Accessories", "Smart Watches", "Power Banks"].map(
                            (c) => (
                                <button
                                    key={c}
                                    onClick={() => setFilter(c)}
                                    className={`w-full text-left px-4 py-2 rounded-lg border ${filter === c ? "bg-purple-600 text-white" : "hover:bg-purple-50"
                                        }`}
                                >
                                    {c}
                                </button>
                            )
                        )}
                    </aside>


                    {/* Product Grid */}
                    <div className="col-span-9 grid grid-cols-3 gap-4">
                        {filteredProducts.map((p) => (
                            <div
                                key={p.product_id}
                                className="border rounded-xl p-4 bg-white shadow-sm flex flex-col"
                            >
                                <img
                                    src={p.product_image}
                                    alt={p.product_title}
                                    className="h-40 object-cover m-auto rounded-lg mb-3"
                                />
                                <h3 className="font-semibold">{p.product_title}</h3>
                                <p className="text-sm opacity-80">Price: ${p.price}</p>
                                <NavLink
                                    to={`/details/${p.product_id}`}
                                    className="mt-auto inline-block text-center px-3 py-2 border border-purple-600 text-purple-600 rounded-xl hover:bg-purple-50"
                                >
                                    View Details
                                </NavLink>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


        </div>
    )
}

export default Productsgrid