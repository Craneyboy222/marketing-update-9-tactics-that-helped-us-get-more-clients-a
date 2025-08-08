import React from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const HomePage: NextPage = () => {
    const user = useSelector((state: RootState) => state.user);

    return (
        <div className="min-h-screen bg-gray-100">
            <Head>
                <title>Enterprise App - Home</title>
                <meta name="description" content="Welcome to the Enterprise Application" />
            </Head>
            <header className="bg-blue-600 p-4 text-white">
                <h1 className="text-2xl">Welcome to Enterprise App</h1>
            </header>
            <main className="p-6">
                {user.isLoggedIn ? (
                    <p>Welcome back, {user.name}!</p>
                ) : (
                    <p>
                        Please <Link href="/login"><a className="text-blue-500">login</a></Link> or <Link href="/register"><a className="text-blue-500">register</a></Link>.
                    </p>
                )}
            </main>
        </div>
    );
};

export default HomePage;