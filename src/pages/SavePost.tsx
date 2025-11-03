import React from 'react';

interface MessageModalProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

const MessageModal: React.FC<MessageModalProps> = ({ message, type, onClose }) => {
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    const borderColor = type === 'success' ? 'border-green-700' : 'border-red-700';

    if (!message) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4">
            <div className={`mt-20 ${bgColor} text-white p-4 rounded-xl shadow-2xl border-b-4 ${borderColor} max-w-sm w-full transition-all duration-300 transform scale-100`}>
                <div className="flex justify-between items-center">
                    <p className="font-semibold">{message}</p>
                    <button onClick={onClose} className="text-white opacity-70 hover:opacity-100 ml-4 font-bold">
                        &times;
                    </button>
                </div>
            </div>
        </div>
    );
};


const UploadIcon = () => (
    <svg className="w-8 h-8 mx-auto text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const BoldIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M12.93 10.07A4.97 4.97 0 0014 8c0-2.76-2.24-5-5-5S4 5.24 4 8c0 1.8.97 3.37 2.4 4.19v-.01c.01.01.01.01.02.02l.01.01c.01.01.01.01.01.02.01.01.01.01.02.01.32.19.66.35 1 .49V15H6v2h8v-2h-1.5v-2.18c.34-.14.68-.3 1-.49.01 0 .01-.01.02-.01.01 0 .01-.01.01-.02.01 0 .01-.01.01-.02l.01-.01.02-.02zM6 8c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z"></path></svg>
);
const ItalicIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M7.75 3h-2v2h2.09l-3.3 9H2.25v2h8v-2H8.16l3.3-9H13.75v-2h-8v2H7.84L7.75 3z"></path></svg>
);



export default function SavePost() {
    const [message, setMessage] = React.useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const closeModal = () => setMessage(null);
    
    const [formData, setFormData] = React.useState({
        title: '',
        slug: '',
        content: '',
    });

    const [isSaving, setIsSaving] = React.useState(false);
    const [imageUrl, setImageUrl] = React.useState<string | null>(null); 

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        setFormData(prev => {
            const newState = { ...prev, [name]: value };

           
            if (name === 'title' && prev.slug === '') {
                
                const newSlug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
                newState.slug = newSlug;
            }

            return newState;
        });
    };

    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage(null); 

        try {
           
            const response = await fetch('http://localhost:4000/api/posts', { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage({ text: '✅ Post saved successfully!', type: 'success' });
              
                setFormData({ title: '', slug: '', content: '' }); 
            } else {
                setMessage({ text: `Error: ${data.error || 'Failed to save post.'}`, type: 'error' });
            }
        } catch (error) {
            console.error('Submission failed:', error);
            setMessage({ text: 'A network error occurred. Please check your connection and that the backend is running.', type: 'error' });
        } finally {
            setIsSaving(false);
           
            setTimeout(closeModal, 4000); 
        }
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-50 p-4">
            
           
            <MessageModal message={message?.text || ""} type={message?.type || 'success'} onClose={closeModal} />

            <div className="bg-white border border-gray-200 shadow-2xl rounded-3xl w-full max-w-7xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3">
                    
                    <div className="lg:col-span-2 p-8 md:p-12">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-800 mb-2">
                            Create a New Post
                        </h1>
                        <p className="text-gray-500 text-md mb-8">
                            Fill in the details to publish your new article.
                        </p>

                        <form className="space-y-6" onSubmit={handleSubmit} id="post-form"> 
                            
                           
                            <div>
                                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Post Title
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    name="title"
                                    value={formData.title} 
                                    onChange={handleChange} 
                                    required
                                    placeholder="e.g., How to Make Dance Music"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                                />
                            </div>

                            
                            <div>
                                <label htmlFor="slug" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Post URL
                                </label>
                                <div className="flex rounded-xl bg-gray-50 border border-gray-300 focus-within:ring-2 focus-within:ring-red-500 overflow-hidden">
                                    <span className="text-gray-500 bg-gray-100 px-4 py-3 text-sm border-r border-gray-300">
                                        https://mysite.com/blog/
                                    </span>
                                    <input
                                        id="slug"
                                        type="text"
                                        name="slug"
                                        value={formData.slug} 
                                        onChange={handleChange} 
                                        required
                                        placeholder="your-post-url"
                                        className="w-full px-4 py-3 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none"
                                    />
                                </div>
                            </div>

                           
                            <div>
                                <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Post Content
                                </label>
                                <div className="flex items-center space-x-2 p-2 bg-gray-100 rounded-t-xl border-b border-gray-300">
                                    <button type="button" className="p-2 rounded hover:bg-gray-200"><BoldIcon /></button>
                                    <button type="button" className="p-2 rounded hover:bg-gray-200"><ItalicIcon /></button>
                                </div>
                                <textarea
                                    id="content"
                                    name="content"
                                    rows={15}
                                    value={formData.content} 
                                    onChange={handleChange} 
                                    required
                                    placeholder="Start writing your amazing article here..."
                                    className="w-full px-4 py-3 rounded-b-xl bg-gray-50 text-gray-800 placeholder-gray-400 border border-t-0 border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-t-0 transition-colors"
                                >
                                </textarea>
                            </div>
                        
                            
                            <div className="lg:hidden">
                                <div className="bg-white rounded-xl shadow-lg p-6">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">Publish</h3>
                                    <div>
                                        <button
                                            type="submit"
                                            disabled={isSaving} 
                                            className={`w-full text-white py-3 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform 
                                                ${isSaving 
                                                    ? 'bg-gray-400 cursor-not-allowed' 
                                                    : 'bg-gradient-to-r from-red-600 to-pink-600 shadow-red-500/30 hover:shadow-red-600/50 hover:-translate-y-0.5'
                                                }`}
                                        >
                                            {isSaving ? 'Saving...' : 'Publish Post'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    
                    <div className="lg:col-span-1 p-8 md:p-12 bg-gray-50/70 border-l border-gray-200">
                        
                        
                        <div className="hidden lg:block bg-white rounded-xl shadow-lg p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Publish</h3>
                            <div>
                                <button
                                    type="submit"
                                    form="post-form" 
                                    disabled={isSaving}
                                    className={`w-full text-white py-3 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform 
                                        ${isSaving 
                                            ? 'bg-gray-400 cursor-not-allowed' 
                                            : 'bg-gradient-to-r from-red-600 to-pink-600 shadow-red-500/30 hover:shadow-red-600/50 hover:-translate-y-0.5'
                                        }`}
                                >
                                    {isSaving ? 'Saving...' : 'Publish Post'}
                                </button>
                            </div>
                        </div>

                       
                        <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Featured Image</h3>
                            {imageUrl ? (
                                <div className="relative">
                                    <img src={imageUrl} alt="Preview" className="w-full h-auto rounded-lg object-cover"/>
                                    <button 
                                        onClick={() => setImageUrl(null)}
                                        className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 leading-none"
                                    >
                                        &times;
                                    </button>
                                </div>
                            ) : (
                                <div className="flex justify-center rounded-lg border-2 border-dashed border-gray-300 px-6 py-10">
                                    <div className="text-center">
                                        <UploadIcon />
                                        <div className="mt-4 flex text-sm leading-6 text-gray-600">
                                            <label
                                                htmlFor="file-upload"
                                                className="relative cursor-pointer rounded-md font-semibold text-red-600 hover:text-red-500"
                                            >
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}