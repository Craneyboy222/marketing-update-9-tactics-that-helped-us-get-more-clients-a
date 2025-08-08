import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  bio: yup.string(),
});

const ProfileForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: { firstName: string; lastName: string; bio: string; }) => {
    console.log('Profile data submitted:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\