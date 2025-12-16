import Link from 'next/link';
import React from 'react';

const StoryCart = ({ story }) => {
    const { name, about, image, designation, experience, skills } = story;

    return (
        <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden flex flex-col h-full hover:shadow-2xl transition-shadow duration-300">
            {/* Image Section */}
            <div className="h-56 overflow-hidden">
                <img 
                    className="w-full h-full object-cover" 
                    src={image} 
                    alt={name} 
                />
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-gray-800">{name}</h2>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        {experience} Exp
                    </span>
                </div>
                
                {/* Short Designation */}
                <p className="text-sm font-medium text-blue-600 mb-3">
                    {designation.split('\n')[0]} {/* ২০ লাইনের প্রথম লাইনটি শুধু দেখাবে */}
                </p>

                {/* Short About Text (সংক্ষেপে দেখানো হচ্ছে) */}
                <p className="text-gray-600 text-sm mb-4">
                    {about.length > 100 ? `${about.substring(0, 100)}...` : about}
                </p>

                {/* Skills Preview */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {skills.slice(0, 3).map((skill, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 text-[10px] px-2 py-1 rounded">
                            #{skill}
                        </span>
                    ))}
                    {skills.length > 3 && <span className="text-gray-400 text-[10px]">+{skills.length - 3} more</span>}
                </div>

                {/* Details Button */}
                <div className="mt-auto">
                    <Link 
                    href={`/stories/${story.id}`}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex justify-center items-center gap-2"
                        
                    >
                        View Full Story
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default StoryCart;