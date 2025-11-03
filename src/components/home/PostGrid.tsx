import React, { useState, useEffect } from "react";
import PostCard from "../ui/PostCard";
import { Link } from 'react-router-dom';


interface BackendPost {
    id: number;
    title: string;
    slug: string;
    content: string; 
    createdAt: string; 
}


interface PostCardProps {
    title: string;
    description: string;
    user: string; 
    date: string;
    imageUrl: string; 
    slug: string; 
}

interface PostGridProps {
    title: string;
}

const PostGrid: React.FC<PostGridProps> = ({ title }) => {
    const [posts, setPosts] = useState<BackendPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('http://localhost:4000/api/posts'); 
                
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                
                const data: BackendPost[] = await response.json();
                setPosts(data);

            } catch (err: any) {
                console.error("Failed to fetch posts:", err);
                setError('Could not load posts. Ensure the backend server is running and accessible.');
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    
    if (loading) {
        return <section className="container mx-auto px-4 py-8 text-center text-gray-500">Loading {title}...</section>;
    }

    if (error) {
        return <section className="container mx-auto px-4 py-8 text-center text-red-600">{error}</section>;
    }
    
    
    return (
        <section className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6">{title}</h2>
            
            {posts.length === 0 ? (
                <div className="text-center p-10 bg-gray-100 rounded-lg">
                    <p className="text-xl text-gray-500">No posts available.</p>
                    <Link to="/savepost" className="text-blue-600 hover:underline">
                        Create your first post!
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {posts.map((post) => {
                        
                       
                        const postCardData: PostCardProps = {
                            title: post.title,
                            description: post.content.substring(0, 150) + '...', 
                            user: "Kavindu",
                            date: new Date(post.createdAt).toLocaleDateString(),
                            imageUrl: "https://bookmestatic.net.nz/bookme-product-images/products/72786/72786_image1_e357126e8d0941d8822b4d6e589799f9jetskisurfers.jpg", // Placeholder image
                            slug: post.slug 
                        };
                        
                       
                        return <PostCard key={post.id} {...postCardData} />;
                    })}
                </div>
            )}
        </section>
    );
};

export default PostGrid;