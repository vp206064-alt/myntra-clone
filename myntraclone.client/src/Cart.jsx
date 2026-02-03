import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate

function Cart() {
    const navigate = useNavigate(); // Tool to change pages via code

    // Initialize State directly from LocalStorage
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('myntraCart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Calculate Total Price
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    // Function to Clear Cart
    const clearCart = () => {
        localStorage.removeItem('myntraCart');
        setCartItems([]);
    };

    // NEW: Handle "Place Order"
    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert("Your bag is empty!");
            return;
        }

        // 1. Simulate Payment Processing
        alert(`Order Placed Successfully! Total: ₹${total}\n\nThank you for shopping with Myntra Clone.`);

        // 2. Clear the Cart
        clearCart();

        // 3. Redirect user back to Home Page
        navigate('/');
    };

    return (
        <div style={{ padding: '50px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '30px' }}>Shopping Bag ({cartItems.length} items)</h1>

            {cartItems.length === 0 ? (
                <h3>Your bag is empty. <Link to="/" style={{ color: '#ff3f6c' }}>Go Shop</Link></h3>
            ) : (
                <div>
                    {/* List of Items */}
                    {cartItems.map((item, index) => (
                        <div key={index} style={{ display: 'flex', gap: '20px', border: '1px solid #eee', padding: '15px', marginBottom: '15px', borderRadius: '5px' }}>
                            <img src={item.imageUrl || item.ImageUrl} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                            <div>
                                <div style={{ fontWeight: 'bold' }}>{item.brand}</div>
                                <div>{item.name}</div>
                                <div style={{ fontWeight: 'bold', marginTop: '10px' }}>₹{item.price}</div>
                            </div>
                        </div>
                    ))}

                    {/* Total Price Section */}
                    <div style={{ marginTop: '30px', borderTop: '1px solid #ddd', paddingTop: '20px', textAlign: 'right' }}>
                        <h2 style={{ fontSize: '20px' }}>Total Amount: <b>₹{total}</b></h2>

                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                            <button onClick={clearCart} style={{ backgroundColor: '#fff', border: '1px solid #ccc', padding: '15px 20px', cursor: 'pointer' }}>
                                CLEAR CART
                            </button>

                            {/* CONNECTED THE BUTTON HERE */}
                            <button
                                onClick={handleCheckout}
                                style={{ backgroundColor: '#ff3f6c', color: 'white', border: 'none', padding: '15px 40px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                PLACE ORDER
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cart;