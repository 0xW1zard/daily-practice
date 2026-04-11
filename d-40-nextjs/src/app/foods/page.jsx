import React from 'react';
import FoodsCard from '../components/foodscard/FoodsCard';

const page = async () => {

    const promice = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods')
    const data = await promice.json();
    const foods = data.data;
    
    return (
        <div className='grid grid-cols-3 justify-items-center'>
            {
                foods.map((food)=> <FoodsCard key={food.id} food={food}></FoodsCard>)
            }
        </div>
    );
};

export default page;