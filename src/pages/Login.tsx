import { useState } from "react";
import React from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig"; 

interface MessageModalProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

const MessageModal: React.FC<MessageModalProps> = ({
  message,
  type,
  onClose,
}) => {
  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";
  const borderColor =
    type === "success" ? "border-green-700" : "border-red-700";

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

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {

      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      
      const user = userCredential.user; 
      
      
      console.log("Logged in User ID:", user.uid);
      console.log("Next step: Fetch profile data from backend using user.getIdToken()");

      setMessage({ text: "Login successful! Redirecting to Home...", type: "success" });
 
      setTimeout(() => {
        window.location.href = "/"; 
      }, 1000); 

    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error.code === "auth/invalid-credential" || error.code === "auth/user-not-found"
          ? "Invalid email or password."
          : "Login failed. Please try again.";
      setMessage({ text: errorMessage, type: "error" });
    } finally {
      setIsLoading(false);
      setFormData((prev) => ({ ...prev, password: "" }));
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
            src="https://img.freepik.com/free-photo/businessman-with-his-partner-working-office_1157-34046.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Abstract background image representing a successful login"
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src =
                "https://placehold.co/600x800/fcc2d7/9f1239?text=Login";
            }}
          />
         
          <div className="absolute inset-0 bg-red-600/10 flex items-end p-8">
            <p className="text-white text-2xl font-bold tracking-tight">
              Access Your Dashboard.
            </p>
          </div>
        </div>

        
        <div className="lg:w-1/2 p-8 md:p-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-800 mb-2">
            Welcome Back
          </h1>

          <p className="text-gray-500 text-md mb-8">
            Sign in to continue to your account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            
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
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                required
              />

              
              <div className="text-right mt-2">
                <a
                  href="#"
                  className="text-xs font-medium text-gray-500 hover:text-red-600 transition-colors"
                >
                  Forgot Password?
                </a>
              </div>
            </div>

           
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-red-500/30 hover:shadow-red-600/50 transition-all duration-300 transform hover:-translate-y-0.5 mt-8 disabled:opacity-70"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-8">
            Don't have an account?{" "}
            <a
              href="/register"
              className="font-bold text-red-600 hover:text-red-700 transition-colors"
            >
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
