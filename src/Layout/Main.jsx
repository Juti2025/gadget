import React from 'react'
import Navbar from '../Components/Shared/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Shared/Footer'
import Banner from '../Components/Banner'

const Main = () => {
    return (
        <div>

            <Navbar />


            <Outlet />
            <Footer />
        </div>
    )
}

export default Main