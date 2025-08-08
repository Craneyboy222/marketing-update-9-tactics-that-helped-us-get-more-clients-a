import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  productName: yup.string().required('Product name is required'),
  price: yup.number().required('Price is required').positive('Price must be a positive number'),
  description: yup.string().required('Description is required'),
});

const ProductForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: { productName: string; price: number; description: string; }) => {
    console.log('Product data submitted:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\