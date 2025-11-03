import React from "react";

interface PostCardProps {
  title: string;
  description: string;
  user: string;
  date: string;
  imageUrl: string;
}

const PostCard: React.FC<PostCardProps> = ({
  title,
  description,
  user,
  date,
  imageUrl,
}) => (
  <div className="bg-white rounded-xl shadow-lg transition duration-300 hover:shadow-xl overflow-hidden">
    <div className="relative h-60 overflow-hidden">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
    </div>

    <div className="p-5">
      <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-red-600 cursor-pointer">
        {title}
      </h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-3">{description}</p>

      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
            <img
              src={`https://picsum.photos/seed/user-${user}/80/80`}
              alt={user}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900">{user}</p>
            <p className="text-xs text-gray-500">{date}</p>
          </div>
        </div>

        <button className="text-gray-400 hover:text-red-600 transition duration-150">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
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
  </div>
);

export default PostCard;