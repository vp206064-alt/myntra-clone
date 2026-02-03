import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`https://localhost:7168/api/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.error(err));
    }, [id]);

    // NEW: Function to save the item
    const addToBag = () => {
        // 1. Get existing cart from browser memory (or empty list)
        const currentCart = JSON.parse(localStorage.getItem('myntraCart')) || [];

        // 2. Add the current product to the list
        currentCart.push(product);

        // 3. Save it back to memory
        localStorage.setItem('myntraCart', JSON.stringify(currentCart));

        // 4. Show success message
        alert(`${product.name} added to Bag!`);
    };

    if (!product) return <h2>Loading...</h2>;

    return (
        <div style={{ padding: '50px', fontFamily: 'sans-serif' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#ff3f6c', fontWeight: 'bold' }}>
                ← Back to Shop
            </Link>
            <div style={{ display: 'flex', gap: '50px', marginTop: '30px' }}>
                <img src={product.imageUrl} alt={product.name} style={{ width: '400px', borderRadius: '10px' }} />
                <div>
                    <h1 style={{ fontSize: '30px', margin: 0 }}>{product.brand}</h1>
                    <h2 style={{ fontSize: '24px', color: '#535766' }}>{product.name}</h2>
                    <div style={{ fontSize: '28px', fontWeight: 'bold', marginTop: '20px' }}>₹{product.price}</div>

                    {/* UPDATED BUTTON with onClick */}
                    <button
                        onClick={addToBag}
                        style={{ backgroundColor: '#ff3f6c', color: 'white', border: 'none', padding: '15px 40px', fontSize: '16px', fontWeight: 'bold', marginTop: '30px', cursor: 'pointer', borderRadius: '4px' }}
                    >
                        ADD TO BAG
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;