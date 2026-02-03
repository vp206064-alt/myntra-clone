import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import ProductDetails from './ProductDetails.jsx'
import Cart from './Cart.jsx'
import Login from './Login.jsx' // <--- IMPORT LOGIN

import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                {/* Route 1: Home Page */}
                <Route path="/" element={<App />} />

                {/* Route 2: Product Details */}
                <Route path="/product/:id" element={<ProductDetails />} />

                {/* Route 3: Cart Page */}
                <Route path="/cart" element={<Cart />} />

                {/* Route 4: Login Page */}
                <Route path="/login" element={<Login />} />

            </Routes>
        </BrowserRouter>
    </React.StrictMode>,
)