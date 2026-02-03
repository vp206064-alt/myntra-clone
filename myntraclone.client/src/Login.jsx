import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Login() {
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState(''); // New State for Password
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        // 1. Call the .NET API
        try {
            const response = await fetch('https://localhost:7168/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobile: mobile, password: password })
            });

            const data = await response.json();

            if (response.ok) {
                // 2. SUCCESS: Save User Name to LocalStorage
                localStorage.setItem('userName', data.name);

                alert("Login Successful! Welcome " + data.name);
                navigate('/'); // Go to Home
                window.location.reload(); // Refresh to update Navbar
            } else {
                // 3. FAIL
                alert("Login Failed: " + data.message);
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong. Is the backend running?");
        }
    };

    return (
        <div style={{ height: '100vh', background: '#fceeea', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ background: 'white', width: '400px', minHeight: '500px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <img src="https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2023/10/29/97330752-9214-41d6-848e-282142f36d2c1698602536767-Flat_20--1-.jpg" alt="Offer" style={{ width: '100%', display: 'block' }} />

                <div style={{ padding: '30px 40px' }}>
                    <h2 style={{ margin: '0 0 20px 0', fontSize: '24px', fontWeight: 'bold', color: '#424553' }}>Login</h2>

                    <form onSubmit={handleLogin}>
                        {/* Mobile Input */}
                        <div style={{ marginBottom: '15px' }}>
                            <input type="text" placeholder="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} maxLength="10" style={{ width: '100%', padding: '12px 10px', border: '1px solid #d4d5d9', fontSize: '14px', outline: 'none' }} />
                        </div>

                        {/* Password Input (NEW) */}
                        <div style={{ marginBottom: '25px' }}>
                            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '12px 10px', border: '1px solid #d4d5d9', fontSize: '14px', outline: 'none' }} />
                        </div>

                        <button type="submit" style={{ width: '100%', background: '#ff3f6c', color: 'white', border: 'none', padding: '12px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer', textTransform: 'uppercase' }}>
                            LOGIN
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;