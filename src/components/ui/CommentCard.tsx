import React from "react";

interface CommentProps {
  user: string;
  comment: string;
  details: string;
}

const CommentCard: React.FC<CommentProps> = ({ user, comment, details }) => (
  <div className="bg-gray-100 p-4 rounded-xl mb-3">
    <h5 className="text-sm font-semibold text-gray-800">{user}</h5>
    <p className="text-xs text-gray-600 my-1">{comment}</p>
    <p className="text-xs text-gray-400">{details}</p>
  </div>
);

export default CommentCard;