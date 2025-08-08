import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  customerName: yup.string().required('Customer name is required'),
  address: yup.string().required('Address is required'),
  orderDate: yup.date().required('Order date is required'),
});

const OrderForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: { customerName: string; address: string; orderDate: Date; }) => {
    console.log('Order data submitted:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\