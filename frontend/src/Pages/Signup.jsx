import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Signup() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        UserName: "",
        Password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const register = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:5000/register",
                form
            );

            Swal.fire(
                "Success",
                "User Created Successfully",
                "success"
            );

            navigate("/login");
        } catch (error) {
            Swal.fire(
                "Error",
                "Failed to create user",
                "error"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">

            <form
                onSubmit={register}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow w-96 space-y-4"
            >

                <h1 className="text-3xl font-bold text-center dark:text-white">
                    Signup
                </h1>

                <input
                    name="UserName"
                    placeholder="Username"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl"
                />

                <input
                    name="Password"
                    type="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl"
                />

              

                <button
                    className="w-full bg-blue-600 text-white p-3 rounded-xl"
                >
                    Create Account
                </button>

                <div className="text-center mt-4">
                    <p className="text-gray-500 dark:text-gray-300">
                        Already have an account?
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="mt-2 text-green-600 font-semibold hover:underline"
                    >
                        Login here
                    </button>
                </div>

            </form>
        </div>
    );
}

export default Signup;