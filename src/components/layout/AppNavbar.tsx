import React from "react";


const DropdownLink = ({ title }) => {

    const [isOpen, setIsOpen] = React.useState(false);


    const ChevronDown = () => (
        <svg
            className={`w-3 h-3 ml-1 transition-transform text-gray-500 ${isOpen ? "rotate-180" : "rotate-0"
                }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
            ></path>
        </svg>
    );

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button className="flex items-center text-gray-800 hover:text-red-600 font-medium text-sm transition duration-150">
                {title}
                <ChevronDown />
            </button>
            {isOpen && (
                <div className="absolute left-0 top-full mt-0 w-40 bg-white border border-gray-100 rounded-lg shadow-xl z-50 py-1">
                    
                    <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                        Sub-Link 1
                    </a>
                    <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                        Sub-Link 2
                    </a>
                </div>
            )}
        </div>
    );
};

export default function AppNavbar() {
    
    return (
        <div className="w-full">
            <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
                <div className="container mx-auto flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
                  
                    <div className="flex items-center space-x-10">
                        
                        <h1 className="text-2xl font-extrabold tracking-tight" onClick={() => window.location.href = '/'}>
                            <span className="text-red-600">Bharat</span>
                            <span className="text-gray-900"> 24/7</span>
                        </h1>

                        
                        <nav className="hidden lg:flex items-center space-x-8">
                            <DropdownLink title="Categories" />
                            <DropdownLink title="Pages" />
                           
                            <a
                                href="#"
                                className="text-gray-800 hover:text-red-600 font-medium text-sm transition duration-150"
                            >
                                Contact Us
                            </a>
                            <a
                                href="#"
                                className="text-gray-800 hover:text-red-600 font-medium text-sm transition duration-150"
                            >
                                About Us
                            </a>
                        </nav>
                    </div>

                    
                    <div className="flex items-center space-x-4">
                        
                        <div className="relative hidden md:block">
                            <input
                                type="text"
                                placeholder="Search Anything"
                                
                                className="w-72 lg:w-96 pl-10 pr-12 py-3 text-sm bg-gray-100 rounded-full focus:outline-none focus:ring-1 focus:ring-gray-300 placeholder-gray-500"
                            />

                        
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 15l-2 2m0 0l-2-2m2 2V8m-3 7h6a3 3 0 000-6H9a3 3 0 000 6z"
                                    />
                                </svg>
                            </span>

                            
                            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-red-600">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </button>
                        </div>

                       
                        <div className="flex items-center space-x-1 border-r border-gray-200 pr-3">
                            <button className="flex items-center space-x-2">
                               
                                <span className="w-10 h-10 bg-red-600 rounded-full text-white font-semibold text-sm flex items-center justify-center shadow-md flex-shrink-0">
                                 
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </span>
                                <span className="hidden lg:inline text-gray-800 font-semibold text-sm">
                                    <p onClick={() => window.location.href = '/register'}>Login | Register</p>

                                </span>
                            </button>
                           
                            <svg
                                className="w-4 h-4 text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 9l-7 7-7-7"
                                ></path>
                            </svg>
                        </div>

                       
                        <button className="p-3 bg-gray-100 rounded-lg text-gray-500 hover:text-red-600 transition duration-150" onClick={() => window.location.href = '/SavePost'}>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>
        </div>
    );
}