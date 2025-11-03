import React from "react";


const categories = [
  { name: "Food", seed: "food-ingredients" },
  { name: "Animal", seed: "wild-animal-safari", active: true, hand: true }, 
  { name: "Car", seed: "sport-car-yellow" },
  { name: "Sport", seed: "football-soccer-ball" },
  { name: "Music", seed: "headphones-music" },
  { name: "Technology", seed: "abstract-tech-chip" },
  { name: "Abstract", seed: "abstract-gradient-colors" },
  { name: "Travel", seed: "beach-travel" },
  { name: "Design", seed: "minimalist-design" },
];

const CategorySlider = () => {
  return (
    <section className="container mx-auto px-4 py-3">
      <div className="relative mx-auto px-0 md:px-4 py-4 max-w-full hidden lg:block">
       
        <div className="flex no-scrollbar md:px-0 px-4 space-x-3 pb-2">
          {categories.map((cat, index) => (
            <button
              key={cat.name}
              className={`
                        relative flex-shrink-0 h-14 w-32 rounded-lg overflow-hidden shadow-md 
                        text-white font-semibold text-sm transition duration-300 transform hover:scale-105
                        ${
                          cat.active
                            ? "ring-2 ring-yellow-400 ring-offset-2 ring-offset-gray-100"
                            : ""
                        } 
                    `}
              style={{
                background: "linear-gradient(135deg, #4b4b4b, #2c2c2c)",
              }} 
            >
            
              <img
                src={`https://picsum.photos/seed/${cat.seed}/300/100`}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover filter blur-[2px] brightness-[0.6] transition duration-300 group-hover:brightness-[0.7]"
              />

              
              <div className="relative z-10 w-full h-full flex items-center justify-center bg-black/20 hover:bg-black/40 transition duration-300">
                #{cat.name}
                
                {cat.hand && (
                  <span className="absolute -left-5 top-1/2 transform -translate-y-1/2 text-2xl z-20 text-yellow-300 drop-shadow-lg animate-pulse-once">
                    👉
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

       
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-gray-100 to-transparent flex items-center justify-end pr-4 pointer-events-none md:hidden">
          <span className="text-gray-500 text-2xl font-bold">&gt;</span>
        </div>
      </div>
    </section>
  );
};

export default CategorySlider;