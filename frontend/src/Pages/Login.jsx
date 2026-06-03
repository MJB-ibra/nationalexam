import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        UserName: "",
        Password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:5000/login",
                formData,
                {
                    withCredentials: true,
                }
            );

            Swal.fire({
                icon: "success",
                title: "Success",
                text: res.data.message,
            });

            navigate("/dashboard");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Login Failed",
                text:
                    error.response?.data?.message ||
                    "Invalid Credentials",
            });
        }
    };

    useEffect(() => {
        axios.get("http://localhost:5000/check-auth", {
            withCredentials: true
        }).then(res => {
            if (res.data.loggedIn) {
                navigate("/dashboard");
            }
        });
    }, []);

    return (
        <div className="min-h-screen flex">

            <div className="hidden lg:flex lg:w-1/2">
                <img
                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
                    alt="HRMS"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="w-full lg:w-1/2 flex justify-center items-center bg-gray-100 dark:bg-gray-900">

                <div className="bg-white dark:bg-gray-800 shadow-xl rounded-3xl p-10 w-full max-w-md">

                    <h1 className="text-4xl font-bold text-center mb-2 dark:text-white">
                        HRMS
                    </h1>

                    <p className="text-center text-gray-500 mb-8">
                        Human Resource Management System
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >
                        <input
                            type="text"
                            name="UserName"
                            placeholder="Username"
                            onChange={handleChange}
                            className="w-full border p-3 rounded-xl"
                        />

                        <input
                            type="password"
                            name="Password"
                            placeholder="Password"
                            onChange={handleChange}
                            className="w-full border p-3 rounded-xl"
                        />

                        <button
                            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
                        >
                            Login
                        </button>
                        <div className="text-center mt-4">
                            <p className="text-gray-500 dark:text-gray-300">
                                Don’t have an account?
                            </p>

                            <button
                                type="button"
                                onClick={() => navigate("/signup")}
                                className="mt-2 text-blue-600 font-semibold hover:underline"
                            >
                                Create Account
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default Login;