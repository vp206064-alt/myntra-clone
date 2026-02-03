import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';

function App() {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    // FIX: Read 'userName' directly here (Not in useEffect)
    const [user, setUser] = useState(() => {
        return localStorage.getItem('userName'); // Returns name or null
    });

    useEffect(() => {
        // Only keep the API call here
        fetch('https://localhost:7168/api/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Error:", err));

        // REMOVED the localStorage code from here to fix the error
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('userName');
        setUser(null);
        window.location.reload();
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="app-container">
            <nav className="navbar">
                <div className="nav-links">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png" alt="Logo" height="40" style={{ marginRight: '10px' }} />
                    <span className="nav-link">MEN</span>
                    <span className="nav-link">WOMEN</span>
                    <span className="nav-link">KIDS</span>
                </div>

                <input type="text" className="search-bar" placeholder="Search for products, brands and more" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

                <div className="nav-links">
                    {/* PROFILE SECTION */}
                    <div className="profile-container" style={{ marginRight: '15px' }}>
                        <div className="nav-icon">
                            <span>👤</span>
                            {/* Show Name if logged in, else 'Profile' */}
                            <span>{user ? `Hi, ${user.split(' ')[0]}` : 'Profile'}</span>
                        </div>

                        <div className="profile-dropdown">
                            <div className="welcome-text">{user ? `Hello, ${user}` : 'Welcome'}</div>
                            <div className="sub-text">{user ? 'Myntra Insider' : 'To access account and manage orders'}</div>

                            {user ? (
                                <button onClick={handleLogout} className="login-btn-dropdown" style={{ background: 'white', cursor: 'pointer' }}>
                                    LOGOUT
                                </button>
                            ) : (
                                <Link to="/login" className="login-btn-dropdown">
                                    LOGIN / SIGNUP
                                </Link>
                            )}

                            <div className="divider"></div>
                            <a href="#" className="menu-item">Orders</a>
                            <a href="#" className="menu-item">Wishlist</a>
                        </div>
                    </div>

                    <Link to="/cart" className="nav-icon">
                        <span>🛍️</span>
                        <span>Bag</span>
                    </Link>
                </div>
            </nav>

            <div className="product-container">
                {filteredProducts.map(p => (
                    <Link key={p.id} to={`/product/${p.id}`} className="product-card">
                        <img src={p.imageUrl || p.ImageUrl} alt={p.name} className="product-image" />
                        <div className="product-info">
                            <h3 className="product-brand">{p.brand}</h3>
                            <p className="product-name">{p.name}</p>
                            <div className="product-price">Rs. {p.price}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default App;