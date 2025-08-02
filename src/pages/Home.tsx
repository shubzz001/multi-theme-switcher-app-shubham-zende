


import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

const Home = () => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        axios
            .get<Product[]>('https://fakestoreapi.com/products')
            .then((response) => setProducts(response.data))
            .catch((error) => console.error('Error fetching products:', error));
    }, []);

    return (
        <div className="px-4 pt-25 py-6 space-y-8">
            <h2 className="text-3xl font-bold text-center">Welcome to the Multi-Theme App</h2>



            <div className="flex justify-center">
                <button className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
                    Explore More
                </button>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <div
                        key={product.id}
                        // className="bg-white dark:bg-gray-800 shadow-xl rounded-lg  overflow-hidden transform hover:scale-105 transition-all"
                        className="  overflow-hidden transform hover:scale-105 transition-all  bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl"
                    >
                        <img
                            src={product.image}
                            alt={product.title}
                            className="h-48 w-full object-contain bg-gray-100 p-4"
                        />
                        <div className="p-4 space-y-2">
                            <h3 className="font-semibold text-lg dark:text-gray-300 truncate">{product.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                                {product.description}
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="font-bold dark:text-gray-300">${product.price}</span>
                                <button className="text-sm bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600">
                                    Buy
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
