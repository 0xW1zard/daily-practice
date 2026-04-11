import Link from 'next/link';
import React from 'react';

const FoodsCard = ({ food }) => {

    const { dish_name, rating, category, price } = food;

    return (
        <Link href={`/foods/${food.id}`} className="hover-3d my-12 mx-2 cursor-pointer">

            {/* content */}
            <div className="card w-96 bg-emerald-100 text-black bg-[radial-gradient(circle_at_bottom_left,#ffffff04_35%,transparent_36%),radial-gradient(circle_at_top_right,#ffffff04_35%,transparent_36%)] bg-size-[4.95em_4.95em]">
                <div className="card-body">
                    <div className="flex justify-between mb-10">
                        <div className="font-bold">{category}</div>
                        <div className="text-5xl opacity-30">❁</div>
                    </div>
                    <div className="text-lg mb-4 opacity-80">{dish_name}</div>
                    <div className="flex justify-between">
                        <div>
                            <div className="text-xs opacity-20">Price</div>
                            <div>{price}</div>
                        </div>
                        <div>
                            <div className="text-xs opacity-20">Rating</div>
                            <div>{rating}</div>
                        </div>
                    </div>
                    
                </div>
            </div>

            {/* 8 empty divs needed for the 3D effect */}
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </Link>
    );
};

export default FoodsCard;