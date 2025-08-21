
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { NavLink, useLocation } from 'react-router-dom'



const Navbar = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';
    return (
        <div className=" flex flex-col w-11/12 m-auto mt-4">
            <header
                className={`sticky top-0 z-20 ${isHome ? "bg-purple-600 text-white" : "bg-white text-gray-900"
                    }`}
            >
                <nav className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
                    <NavLink to="/" className="font-bold text-lg">
                        Gadget Heaven
                    </NavLink>
                    <div>
                        <ul className="flex gap-4">
                            <li>
                                <NavLink
                                    to="/"
                                    end
                                    className={({ isActive }) =>
                                        isActive ? "font-semibold underline" : ""
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/statistics"
                                    className={({ isActive }) =>
                                        isActive ? "font-semibold underline" : ""
                                    }
                                >
                                    Statistics
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/dashboard"
                                    className={({ isActive }) =>
                                        isActive ? "font-semibold underline" : ""
                                    }
                                >
                                    Dashboard
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <ul className='flex gap-4'>
                            <li>
                                <NavLink to="/wishlist" className="text-xl hover:text-purple-600">
                                    <FiHeart />
                                </NavLink>
                            </li>

                            {/* Cart Icon */}
                            <li>
                                <NavLink to="/cart" className="text-xl hover:text-purple-600">
                                    <FiShoppingCart />
                                </NavLink>
                            </li>
                        </ul>
                    </div>


                </nav>
            </header>


        </div>

    )
}

export default Navbar