import React from 'react'
import { Navigate } from 'react-router-dom'
import featuredimg from '../assets/banner.jpg'


const Banner = () => {
    return (
        <div className='w-11/12 m-auto'>

            <section className="relative bg-purple-600 text-white pt-8 py-20 pb-40 text-center rounded-b-3xl">
                <h1 className="text-5xl w-2/3 m-auto font-bold mb-4">
                    Upgrade Your Tech Accessorize with Gadget Heaven Accessories
                </h1>
                <p className="max-w-2xl mx-auto mb-6 opacity-90">
                    Explore the latest gadgets that will take your experience to the next level.
                    From smart devices to the coolest accessories, we have it all!
                </p>
                <button
                    onClick={() => Navigate("/dashboard")}
                    className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-2xl shadow"
                >
                    Shop Now
                </button>

                <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-20 w-80 md:w-90 border-white rounded-3xl border-8">
                    <img
                        src={featuredimg}
                        alt="Featured Product"
                        className="rounded-2xl shadow-lg"
                    />
                </div>
            </section>

        </div>
    )
}

export default Banner