import React, { useEffect } from 'react';
import { NextPage } from 'next';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchOrders } from '../store/ordersSlice';

const OrdersPage: NextPage = () => {
    const dispatch = useDispatch();
    const { orders, loading, error } = useSelector((state: RootState) => state.orders);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading orders</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Orders</h1>
            <div className="bg-white p-4 rounded shadow-md">
                {orders.map(order => (
                    <div key={order.id} className="border-b border-gray-200 py-2">
                        <p><strong>Order ID:</strong> {order.id}</p>
                        <p><strong>Status:</strong> {order.status}</p>
                        <p><strong>Total:</strong> ${order.total}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrdersPage;