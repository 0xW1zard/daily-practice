import Image from 'next/image';
import React from 'react';

const page = async ({params}) => {
    const {foodid} = await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodid}`);
    const food = await res.json();
    
    const { dish_name, rating, category, price, alternative_names, main_ingredients, approximate_nutrition_per_serving, possible_price_in_dhaka, cuisine, origin_and_popularity, cooking_steps, image_link } = food.data;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* --- Hero Section --- */}
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-1/2 h-80 md:h-auto bg-gray-200">
            <Image
              src={image_link}
              alt={dish_name}
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />

          </div>
          
          {/* Title & Quick Info */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-orange-100 text-orange-600 text-sm font-semibold rounded-full uppercase tracking-wider">
                {category}
              </span>
              <span className="flex items-center text-yellow-500 font-bold">
                <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {rating}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
              {dish_name}
            </h1>
            
            <p className="text-gray-500 text-lg mb-6 italic">
              Also known as: {alternative_names.join(', ')}
            </p>
            
            <div className="flex items-end gap-2 mb-6">
              <span className="text-4xl font-black text-green-600">৳{price}</span>
              <span className="text-gray-500 mb-1">base price</span>
            </div>
            
            <button className="w-full md:w-auto px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-xl transition-colors">
              Order Now
            </button>
          </div>
        </div>

        {/* --- Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 p-8 md:p-12 border-t border-gray-100">
          
          {/* Main Content (Left 2 Columns) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* About & Origin */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">About this Dish</h2>
              <p className="text-gray-700 leading-relaxed mb-2">
                <span className="font-semibold text-gray-900">Cuisine:</span> {cuisine}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {origin_and_popularity}
              </p>
            </section>

            {/* Ingredients */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">Main Ingredients</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {main_ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Cooking Steps */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Cooking Instructions</h2>
              <div className="space-y-6">
                {cooking_steps.map((step, index) => {
                  const [title, description] = step.split(': ');
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg">
                        {index + 1}
                      </div>
                      <div>
                        {description ? (
                          <>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
                            <p className="text-gray-700 leading-relaxed">{description}</p>
                          </>
                        ) : (
                          <p className="text-gray-700 leading-relaxed mt-2">{step}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar (Right 1 Column) */}
          <div className="space-y-8">
            
            {/* Nutrition Card */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Nutrition per Serving
              </h3>
              <div className="space-y-3">
                {Object.entries(approximate_nutrition_per_serving).map(([key, value]) => (
                  <div key={key} className="flex flex-col border-b border-blue-200/50 pb-2 last:border-0">
                    <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{key}</span>
                    <span className="text-gray-800 font-medium">{value}</span>
                  </div>
                ))}
              </div>    
            </div>

            {/* Dhaka Prices Card */}
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-emerald-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Dhaka Price Guide
              </h3>
              <div className="space-y-4">
                {Object.entries(possible_price_in_dhaka).map(([key, value]) => {
                  const formattedKey = key.replace(/_/g, ' ');
                  return (
                    <div key={key}>
                      <span className="block text-sm font-bold text-gray-700 capitalize mb-1">{formattedKey}</span>
                      <span className="block text-sm text-gray-600 bg-white p-2 rounded-lg border border-emerald-200/50">{value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
    );
};

export default page;