import React, { useEffect } from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchProducts } from '../store/productsSlice';

const ProductsPage: NextPage = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state: RootState) => state.products);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading products</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white p-4 rounded shadow-md">
                        <h2 className="text-lg font-bold">{product.name}</h2>
                        <p>{product.description}</p>
                        <Link href={`/products/${product.id}`}><a className="text-blue-500">View Details</a></Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsPage;