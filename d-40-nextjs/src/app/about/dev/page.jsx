import Link from 'next/link';
import React from 'react';


const blog = [
    {
        "id": 1,
        "title": "Mastering React Hooks: A Comprehensive Guide",
        "excerpt": "Dive deep into useState, useEffect, and custom hooks to build more efficient and maintainable React applications.",
        "author": "Sarah Jenkins",
        "date": "2026-03-15",
        "coverImage": "https://picsum.photos/id/1/800/400",
        "category": "Web Development",
        "tags": ["React", "JavaScript", "Frontend"],
        "readTime": 8,
        "likes": 245
    },
    {
        "id": 2,
        "title": "The Future of AI in Everyday UI Design",
        "excerpt": "Explore how artificial intelligence is shaping the way designers create user interfaces and user experiences in modern web apps.",
        "author": "David Chen",
        "date": "2026-03-22",
        "coverImage": "https://picsum.photos/id/2/800/400",
        "category": "UI/UX Design",
        "tags": ["AI", "Design", "UX"],
        "readTime": 5,
        "likes": 182
    },
    {
        "id": 3,
        "title": "Why Tailwind CSS is Still Dominating in 2026",
        "excerpt": "From rapid prototyping to production-ready builds, here is why developers continue to choose utility-first CSS frameworks.",
        "author": "Alex Rivera",
        "date": "2026-04-02",
        "coverImage": "https://picsum.photos/id/3/800/400",
        "category": "CSS",
        "tags": ["Tailwind", "CSS", "Styling"],
        "readTime": 6,
        "likes": 310
    },
    {
        "id": 4,
        "title": "10 Productivity Hacks for Remote Developers",
        "excerpt": "Working from home can be distracting. Learn these 10 proven strategies to stay focused and write clean code all day.",
        "author": "Emily Carter",
        "date": "2026-04-08",
        "coverImage": "https://picsum.photos/id/4/800/400",
        "category": "Lifestyle",
        "tags": ["Remote Work", "Productivity", "Career"],
        "readTime": 4,
        "likes": 128
    },
    {
        "id": 5,
        "title": "Understanding LocalStorage and Context API",
        "excerpt": "A step-by-step tutorial on how to persist user data across sessions without relying on a backend database.",
        "author": "John Doe",
        "date": "2026-04-09",
        "coverImage": "https://picsum.photos/id/5/800/400",
        "category": "Tutorial",
        "tags": ["React", "State Management", "Web APIs"],
        "readTime": 7,
        "likes": 405
    }
]

const page = () => {
    return (
        <div className='text-2xl'>
            I am a developer, and this is my about page.
            {
                blog.map((post) => (<div key={post.id} className='border-2 border-black p-4 m-4'>
                    <h2>{post.title}</h2>
                    <button className='btn btn-primary'>
                        <Link href={`./dev/${post.id}`}>Read More</Link>
                    </button>
                </div>))
            }
        </div>
    );
};

export default page;