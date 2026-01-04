import { useContext, useState } from "react";
import AuthContext from "../Context/AuthContext/AuthContext";

export default function Signup() {
    const { Signup } = useContext(AuthContext);
    const [sinData, setsinData] = useState({ 
        name: "", 
        email: "", 
        password: "" 
    });

    const handleChange = (e) => {
        setsinData({ 
            ...sinData, 
            [e.target.name]: e.target.value 
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        Signup(sinData);
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h2 className="card-title text-center mb-4">Create Account</h2>
                            <form onSubmit={handleSubmit}>
                                {/* Name Field */}
                                <div className="mb-3">
                                    <label className="form-label">Full Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control"
                                        name="name" 
                                        placeholder="Username"
                                        value={sinData.name} 
                                        onChange={handleChange} 
                                        required
                                    />
                                </div>

                                {/* Email Field */}
                                <div className="mb-3">
                                    <label className="form-label">Email Address</label>
                                    <input 
                                        type="email" 
                                        className="form-control"
                                        name="email" 
                                        placeholder="name@example.com"
                                        value={sinData.email} 
                                        onChange={handleChange} 
                                        required
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="mb-4">
                                    <label className="form-label">Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control"
                                        name="password" 
                                        placeholder="••••••••"
                                        value={sinData.password} 
                                        onChange={handleChange} 
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary w-100">
                                    Sign Up
                                </button>
                            </form>
                            <div className="mt-3 text-center">
                                <small className="text-muted">
                                    Already have an account? <a href="/login">Log in</a>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}