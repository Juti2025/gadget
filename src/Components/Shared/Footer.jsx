import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="border-t pt-10 bg-gray-50 flex flex-col text-center">
          <h2 className='font-bold text-2xl py-2 '>Gadget Heaven</h2>
          <p className='font-medium text-lg text-slate-600'> Leading the way in cutting-edge technology and innovation.</p>
        <div className=" mx-auto p-10 text-lg text-gray-600 grid grid-cols-3 gap-44">
          <div>
            <h4 className="font-bold">Services</h4>
            <p>Product Support</p>
            <p>Order Tracking</p>
            <p>Shipping $ Delivery</p>
            <p>Returns</p>
          </div>
          <div>
            <h4 className="font-bold">Company</h4>
            <p>About us</p>
            <p>Carrers</p>
            <p>Contact</p>
          </div>
          <div>
            <h4 className="font-bold">Legal</h4>
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
            <p>Cookie Policy</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer