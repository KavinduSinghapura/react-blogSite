import React from "react";
import CommentCard from "../ui/CommentCard";
import { RedMarker } from "../ui/Icons";

const comments = [
  {
    user: "Ellsmartx",
    comment: "How nice does this look 🤩 I feel it should be delicious, Thank you",
    details: "3 days ago",
  },
  {
    user: "Cassia",
    comment: "Take a next, I'll be cheer up you again is 2 next Game Go Go",
    details: "4 days ago",
  },
  {
    user: "Amanda",
    comment: "You Were Stunning Today, Jan! ❤️ Great Match 💪",
    details: "5 days ago",
  },
  {
    user: "Denis Simonassi",
    comment: "It Was a Great Match Today, Jan! You Did Great 🇩🇪",
    details: "6 days ago",
  },
];


const footerStyle = {
  background: "linear-gradient(to right, #f8f8f8 60%, white 60%)",
};

const Footer = () => {
  return (
    <footer className="w-full bg-gray-50 pt-16 m-4" style={footerStyle}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
         
          <div
            className="lg:col-span-7 p-6 md:p-10"
            style={{
              backgroundColor: "#f8f8f8", 
              borderTopLeftRadius: "3rem", 
              borderBottomLeftRadius: "3rem",
              paddingBottom: "0", 
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  <RedMarker />
                  Mega News
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
                  Lorem Ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae
                  congue mauris rhoncus. Aenean vel elit scelerisque. In egestas
                  erat imperdiet sed euismod nisi. Porta lorem mollis. Morbi
                  tristique senectus et netus. Mattis pellentesque id nibh
                  tortor id aliquet lectus proin.
                </p>
              </div>

             
              <div>
                
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  <RedMarker />
                  Categories
                </h3>
                <ul className="space-y-1 text-sm text-gray-500 mb-8">
                  {[
                    "Culture",
                    "Fashion",
                    "Featured",
                    "Food",
                    "Healthy Living",
                    "Technology",
                  ].map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:text-red-600">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

               
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  <RedMarker />
                  Social Network
                </h3>
                <div className="flex space-x-3">
                  <button className="flex items-center bg-pink-500 hover:bg-pink-600 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                    <span className="mr-2">📸</span> Instagram
                  </button>
                  <button className="flex items-center bg-blue-400 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                    <span className="mr-2">🐦</span> Twitter
                  </button>
                </div>
              </div>
            </div>

           
            <div className="mt-10">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                <RedMarker />
                Newsletters
              </h3>
              <div className="relative max-w-xs">
                <input
                  type="email"
                  placeholder="Write Your Email..."
                  className="w-full p-3 pr-10 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 text-sm text-gray-800"
                />
                <button className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-red-600">
                  <span className="text-lg">✉️</span>
                </button>
              </div>
            </div>

            
            <div className="mt-12 pt-6 border-t border-gray-300 text-sm flex justify-between text-gray-500">
              <p>Privacy Policy | Terms & Conditions</p>
              <p>All Copyright &copy; {new Date().getFullYear()} Reserved</p>
            </div>
          </div>

          
          <div className="lg:col-span-5 p-6 m-4 md:p-10 bg-white">
            
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              <RedMarker />
              New Comments
            </h3>
            <div className="mb-10">
              {comments.map((c, index) => (
                <CommentCard key={index} {...c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;