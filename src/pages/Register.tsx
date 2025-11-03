import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig"; 

// MessageModal component
interface MessageModalProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

const MessageModal: React.FC<MessageModalProps> = ({ message, type, onClose }) => {
  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";
  const borderColor = type === "success" ? "border-green-700" : "border-red-700";

  if (!message) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4">
      <div
        className={`mt-20 ${bgColor} text-white p-4 rounded-xl shadow-2xl border-b-4 ${borderColor} max-w-sm w-full transition-all duration-300 transform scale-100`}
      >
        <div className="flex justify-between items-center">
          <p className="font-semibold">{message}</p>
          <button
            onClick={onClose}
            className="text-white opacity-70 hover:opacity-100 ml-4 font-bold"
          >
            &times;
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;
      const token = await user.getIdToken();

      
      const backendResponse = await fetch(
        "http://localhost:4000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name: formData.name }),
        }
      );

      if (!backendResponse.ok) {
        const errorData = await backendResponse.json();
        throw new Error(errorData.message || "Backend registration failed.");
      }

      
      setMessage({ text: "Registration successful! Redirecting to login...", type: "success" });
      setFormData({ name: "", email: "", password: "" });
      
     
      setTimeout(() => {
        window.location.href = '/login'; 
      }, 1500);


    } catch (error) {
      console.error(error);
      const errorMessage = error.code === "auth/email-already-in-use"
          ? "This email is already registered."
          : error.message || "Registration failed. Please try again.";
      setMessage({ text: errorMessage, type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => setMessage(null);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <MessageModal
        message={message?.text || ""}
        type={message?.type || "success"}
        onClose={closeModal}
      />

      <div className="flex flex-col lg:flex-row bg-white border border-gray-200 shadow-2xl rounded-3xl w-full max-w-5xl overflow-hidden">
        
       
        <div className="lg:w-1/2 hidden lg:block relative">
          <img
            src="https://img.freepik.com/premium-psd/young-modern-businessman-wearing-blue-suit-standing-with-open-laptop-hands-transparent-png_1270132-7020.jpg"
            alt="Abstract background image representing digital collaboration"
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target;
              target.onerror = null;
              target.src = "https://placehold.co/600x800/9f1239/fcc2d7?text=REGISTER";
            }}
          />
         
          <div className="absolute inset-0 bg-red-600/10 flex items-end p-8">
            <p className="text-white text-2xl font-bold tracking-tight">
              Join our community today.
            </p>
          </div>
        </div>

       
        <div className="lg:w-1/2 p-8 md:p-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-800 mb-2">
            Create Your Account
          </h1>
          <p className="text-gray-500 text-md mb-8">
            Start your journey with us in just a few clicks.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                required
              />
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                required
              />
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Create a password (min. 6 characters)"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                required
              />
            </div>

           
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-red-500/30 hover:shadow-red-600/50 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center disabled:opacity-70"
            >
              {isLoading ? "Registering..." : "Register Now"}
            </button>
          </form>
           
          <p className="text-center text-gray-500 text-sm mt-8">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-bold text-red-600 hover:text-red-700 transition-colors"
            >
              Login here
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}
