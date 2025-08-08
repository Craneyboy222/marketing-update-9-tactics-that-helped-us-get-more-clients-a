import React, { useEffect } from 'react';
import { NextPage } from 'next';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchProfile } from '../store/profileSlice';

const ProfilePage: NextPage = () => {
    const dispatch = useDispatch();
    const { profile, loading, error } = useSelector((state: RootState) => state.profile);

    useEffect(() => {
        dispatch(fetchProfile());
    }, [dispatch]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading profile</p>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">My Profile</h1>
            <div className="bg-white p-4 rounded shadow-md">
                <p><strong>Name:</strong> {profile.name}</p>
                <p><strong>Email:</strong> {profile.email}</p>
                <p><strong>Bio:</strong> {profile.bio}</p>
            </div>
        </div>
    );
};

export default ProfilePage;