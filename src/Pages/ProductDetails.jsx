import React from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
    const {id} = useParams();
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-4">
            <div className="bg-gray-100 h-64 rounded-xl" />
            <h1 className="text-3xl font-bold">Product Name #{id}</h1>
            <p className="text-lg">Price: $199</p>
            <p className="opacity-80">
                Detailed description of the product goes here. It includes specification,
                availability, rating, etc.
            </p>
            <div className="flex gap-4">
                <button className="px-4 py-2 bg-purple-600 text-white rounded-xl">
                    Add to Cart
                </button>
                <button className="px-4 py-2 border border-purple-600 text-purple-600 rounded-xl">
                    ♥ Add to Wishlist
                </button>
            </div>
        </div>
    )
}

export default ProductDetails