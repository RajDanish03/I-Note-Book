import { useContext, useState } from "react";
import AuthContext from "../Context/AuthContext/AuthContext";

export default function Login() {
    // 1. Access the Login function from context
    const { Login } = useContext(AuthContext);

    // 2. State for login credentials
    const [loginData, setLoginData] = useState({ 
        email: "", 
        password: "" 
    });

    // 3. Update state on change
    const handleChange = (e) => {
        setLoginData({ 
            ...loginData, 
            [e.target.name]: e.target.value 
        });
    };

    // 4. Handle login submission
    const handleSubmit = (e) => {
        e.preventDefault();
        Login(loginData);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-sm border-0">
                        <div className="card-body p-4">
                            <h2 className="card-title text-center mb-4">Welcome Back</h2>
                            <p className="text-center text-muted mb-4">Please enter your details</p>
                            
                            <form onSubmit={handleSubmit}>
                                {/* Email Field */}
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Email Address</label>
                                    <input 
                                        type="email" 
                                        className="form-control"
                                        name="email" 
                                        placeholder="email@example.com"
                                        value={loginData.email} 
                                        onChange={handleChange} 
                                        required
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="mb-4">
                                    <label className="form-label fw-bold">Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control"
                                        name="password" 
                                        placeholder="Enter your password"
                                        value={loginData.password} 
                                        onChange={handleChange} 
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-success w-100 mb-3">
                                    Login
                                </button>
                            </form>

                            <div className="text-center">
                                <small className="text-muted">
                                    Don't have an account? <a href="/signup" className="text-decoration-none">Sign Up</a>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}