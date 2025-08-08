import React from 'react';
import { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const RegisterPage: NextPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data: any) => {
        try {
            const response = await axios.post('/api/register', data);
            // handle successful registration
        } catch (error) {
            // handle registration error
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md w-full max-w-md">
                <h2 className="text-lg font-bold mb-4">Register</h2>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input {...register('name', { required: 'Name is required' })} id="name" type="text" className="mt-1 p-2 w-full border rounded" />
                    {errors.name && <span role="alert" className="text-red-600">{errors.name.message}</span>}
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input {...register('email', { required: 'Email is required' })} id="email" type="email" className="mt-1 p-2 w-full border rounded" />
                    {errors.email && <span role="alert" className="text-red-600">{errors.email.message}</span>}
                </div>
                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    <input {...register('password', { required: 'Password is required' })} id="password" type="password" className="mt-1 p-2 w-full border rounded" />
                    {errors.password && <span role="alert" className="text-red-600">{errors.password.message}</span>}
                </div>
                <button type="submit" className="bg-blue-500 text-white p-2 w-full rounded">Register</button>
            </form>
        </div>
    );
};

export default RegisterPage;