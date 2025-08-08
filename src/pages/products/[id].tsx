import React, { useEffect } from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { fetchProduct } from '../../store/productSlice';

const ProductDetailPage: NextPage = () => {
    const router = useRouter();
    const { id } = router.query;
    const dispatch = useDispatch();
    const { product, loading, error } = useSelector((state: RootState) => state.product);

    useEffect(() => {
        if (id) {
            dispatch(fetchProduct(id as string));
        }
    }, [id, dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading product</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Product Details</h1>
            <div className="bg-white p-4 rounded shadow-md">
                <h2 className="text-lg font-bold">{product.name}</h2>
                <p>{product.description}</p>
                <p><strong>Price:</strong> ${product.price}</p>
            </div>
        </div>
    );
};

export default ProductDetailPage;