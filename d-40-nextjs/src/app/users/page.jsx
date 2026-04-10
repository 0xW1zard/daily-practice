import Link from 'next/link';
import React from 'react';


export const metadata = {
    title: 'Users',
    description: 'All users in the system',
  }

const page = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await res.json();

    return (
        <div className='flex flex-wrap gap-4'>
            {
                users.map((user) => <div key={user.id} className="card bg-info text-primary-content w-112.5">
                    <div className="card-body">
                        <h2 className="card-title">{user.name}</h2>
                        <div>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque suscipit, distinctio commodi provident, natus esse rerum cumque explicabo dignissimos quia unde dicta quis ipsum voluptate dolorem perferendis? Nihil, illo quae!
                        </div>
                        <div className="card-actions justify-end">
                            <button className="btn"><Link href={`/users/${user.id}`}>More Info</Link></button>
                        </div>
                    </div>
                </div>)
            }
        </div>
    );
};

export default page;