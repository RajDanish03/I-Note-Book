import Axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthContext from "./AuthContext";

export default function NoteState(props) {
    const host = "http://localhost:5000";
    const navigate = useNavigate();

    const Signup = async (sinData) => {
        try {
            const response = await Axios.post(
                `${host}/api/auth/signup`,
                {
                    name: sinData.name,
                    email: sinData.email,
                    password: sinData.password
                },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            console.log("Response data:", response.data);

            // ✅ FIX: check for token (as shown in image)
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                alert("Account Created Successfully!");
                navigate('/'); // ✅ NOW THIS WILL WORK
            }

        } catch (error) {
            alert("Error during signup:", error.response?.data || error.message)
        }
    };


    const Login = async (loginData) => {
        try {
            const response = await Axios.post(
                `${host}/api/auth/login`,
                {
                    email: loginData.email,
                    password: loginData.password
                },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            console.log("Response data:", response.data);

            // ✅ FIX: check for token (as shown in image)
            if (response.data.authToken
            ) {
                localStorage.setItem('token', response.data.authToken
                );
                alert("Welcome Back!");
                navigate('/'); // ✅ NOW THIS WILL WORK
            }

        } catch (error) {
            alert("Error during signup:", error.response?.data || error.message)
        }
    };


    const IsloggedIn = () => {
        let token = localStorage.getItem("token");
        if (!token) {
            alert("Must Loggin For this Page");
            navigate("/login")
        }
    }
    return (
        <AuthContext.Provider value={{ Signup, Login, IsloggedIn }}>
            {props.children}
        </AuthContext.Provider>
    );
}
