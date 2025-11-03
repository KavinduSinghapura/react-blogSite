import React from "react";

interface HeroCardProps {
  title: string;
  user: string;
  date: string;
  imageUrl: string;
}

const HeroCard: React.FC<HeroCardProps> = ({
  title,
  user,
  date,
  imageUrl,
}) => {
  return (
    <a
      href="#"
      className="block group w-full h-96 rounded-2xl overflow-hidden shadow-xl transition-transform duration-300 hover:scale-[1.02] relative"
    >
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-90"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src =
            "https://placehold.co/600x400/CCCCCC/333333?text=Image+Loading+Error";
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 to-transparent"></div>
        <div className="relative z-10 text-white">
          <h3 className="text-xl font-bold mb-3 leading-snug">{title}</h3>
          <div className="flex items-center space-x-2 text-xs font-medium text-gray-200">
            <span>{user}</span>
            <span className="h-1 w-1 bg-gray-400 rounded-full"></span>
            <span>{date}</span>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300 pointer-events-none"></div>
    </a>
  );
};

export default HeroCard;