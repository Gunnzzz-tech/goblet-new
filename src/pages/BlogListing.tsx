import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogPosts } from '../data/blogs';
import { Bookmark, MoreHorizontal } from 'lucide-react';

export default function BlogListing() {
    const [activeTab, setActiveTab] = useState<'foryou' | 'featured'>('foryou');
    const navigate = useNavigate();

    // For demo purposes, we'll just shuffle or filter the same list
    const displayPosts = activeTab === 'foryou'
        ? blogPosts
        : [...blogPosts].sort((a, b) => b.claps - a.claps);

    return (
        <div className="min-h-screen bg-white font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Main Content Feed */}
                    <div className="lg:w-2/3">
                        {/* Tabs */}
                        <div className="flex items-center gap-8 border-b border-gray-200 mb-10 overflow-x-auto no-scrollbar">
                            <button
                                onClick={() => setActiveTab('foryou')}
                                className={`pb-4 text-sm font-medium transition-colors whitespace-nowrap ${activeTab === 'foryou'
                                    ? 'text-gray-900 border-b-2 border-gray-900'
                                    : 'text-gray-500 hover:text-gray-900'
                                    }`}
                            >
                                For you
                            </button>
                            <button
                                onClick={() => setActiveTab('featured')}
                                className={`pb-4 text-sm font-medium transition-colors whitespace-nowrap ${activeTab === 'featured'
                                    ? 'text-gray-900 border-b-2 border-gray-900'
                                    : 'text-gray-500 hover:text-gray-900'
                                    }`}
                            >
                                Featured
                            </button>
                        </div>

                        {/* Blog List */}
                        <div className="space-y-12">
                            {displayPosts.map((post) => (
                                <article key={post.id} className="group cursor-pointer" onClick={() => navigate(`/blog/${post.slug}`)}>
                                    <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
                                        <div className="flex-1 min-w-0 pr-4">
                                            {/* Author Header */}
                                            <div className="flex items-center gap-2 mb-3">
                                                <img
                                                    src={post.author.avatar}
                                                    alt={post.author.name}
                                                    className="w-6 h-6 rounded-full object-cover"
                                                />
                                                <span className="text-sm font-medium text-gray-900">{post.author.name}</span>
                                                {post.author.bio && (
                                                    <>
                                                        <span className="text-gray-400 text-xs">•</span>
                                                        <span className="text-gray-500 text-sm truncate hidden sm:block max-w-[200px]">{post.author.bio}</span>
                                                    </>
                                                )}
                                                <span className="text-gray-400 text-sm">{post.publishedAt.includes('ago') ? '' : 'in'} {post.tags[0]}</span>
                                            </div>

                                            {/* Content Preview */}
                                            <div className="mb-2">
                                                <h2 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:underline decoration-gray-900 decoration-2 underline-offset-4 mb-2 line-clamp-2 leading-tight">
                                                    {post.title}
                                                </h2>
                                                <p className="text-gray-600 text-base line-clamp-2 md:line-clamp-3 leading-relaxed">
                                                    {post.subtitle}
                                                </p>
                                            </div>

                                            {/* Footer Metadata */}
                                            <div className="flex items-center justify-between mt-6">
                                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                                    <span>{post.publishedAt}</span>
                                                    <span>{post.readTime}</span>
                                                    {post.tags.slice(0, 1).map(tag => (
                                                        <span key={tag} className="bg-gray-100 px-2 py-1 rounded-full text-xs hidden sm:inline-block">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex items-center gap-4 text-gray-500">
                                                    <button className="hover:text-gray-900 transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                                                        <Bookmark className="w-5 h-5" />
                                                    </button>
                                                    <button className="hover:text-gray-900 transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                                                        <MoreHorizontal className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Thumbnail Image */}
                                        {post.image && (
                                            <div className="w-full md:w-40 md:h-28 h-48 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className="border-b border-gray-100 mt-10"></div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar (Desktop Only) */}
                    <div className="hidden lg:block lg:w-1/3 pl-8 border-l border-gray-100 min-h-screen">
                        <div className="sticky top-24">
                            <h3 className="font-bold text-gray-900 mb-6">Staff Picks</h3>
                            <ul className="space-y-6 mb-10">
                                {blogPosts.slice(0, 3).map((post) => (
                                    <li key={`staff-${post.id}`} className="cursor-pointer group" onClick={() => navigate(`/blog/${post.slug}`)}>
                                        <div className="flex items-center gap-2 mb-2">
                                            <img src={post.author.avatar} className="w-5 h-5 rounded-full" />
                                            <span className="text-xs font-medium text-gray-900">{post.author.name}</span>
                                        </div>
                                        <h4 className="font-bold text-gray-900 text-base leading-snug group-hover:text-gray-700">
                                            {post.title}
                                        </h4>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="font-bold text-gray-900 mb-6">Recommended Topics</h3>
                            <div className="flex flex-wrap gap-2 mb-10">
                                {['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Programming', 'Career', 'Remote Work', 'Productivity'].map(topic => (
                                    <button key={topic} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition-colors">
                                        {topic}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900">Who to follow</h3>
                                {[1, 2].map((i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/150?u=${i}`} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">Tech Insider</div>
                                                <div className="text-xs text-gray-500">Tech News & Reviews</div>
                                            </div>
                                        </div>
                                        <button className="border border-gray-900 rounded-full px-3 py-1 text-sm font-medium hover:bg-gray-50">
                                            Follow
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
