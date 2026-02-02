import { useState } from "react";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            
            const response = await axios.get("https://jsonplaceholder.typicode.com/users");
            
            const userExists = response.data.find(user => 
                user.email === email || user.username === username
            );

            if (userExists) {
                console.log("Login successful");
                localStorage.setItem('user', JSON.stringify(userExists));
                navigate('/dashboard');
            } else {
                setError("Invalid credentials. Try using: Sincere@april.biz or Bret");
            }
        } catch (error) {
            console.error("Login error:", error);
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const fillTestCredentials = () => {
        setEmail("Sincere@april.biz");
        setUsername("Bret");
    };

    return (
        <div className="mb-6 p-4 bg-white rounded-lg shadow">
            <h2>Login</h2>
            <form className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4" onSubmit={handleLogin}>
                <input 
                    type="email" 
                    name="email" 
                    id="email" 
                    value={email} 
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-2 border border-gray-300 rounded"
                />
                
                <input 
                    type="text" 
                    name="username"
                    id="username"
                    value={username} 
                    placeholder="Enter username"
                    onChange={(e) => setUsername(e.target.value)} 
                    required
                    className="w-full p-2 border border-gray-300 rounded"
                />
                
                {error && <div className="error-message">{error}</div>}
                
                <button type="submit" disabled={loading} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
                    {loading ? "Logging in..." : "Login"}
                </button>
                
                <button 
                    type="button" 
                    onClick={fillTestCredentials}
                    className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
                >
                    Fill Test Credentials
                </button>
                
                <div className="test-credentials">
                    <p>Test Email: Sincere@april.biz</p>
                    <p>Test Username: Bret</p>
                </div>
            </form>
        </div>
    );
}