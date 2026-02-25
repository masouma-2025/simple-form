import FormInput from './FormInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registervalid } from '../validation/RegisterSchema';
import { useState } from 'react';

export default function RegisterForm() {

  const [success, setSuccess] =useState(""); 
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(registervalid),
    mode: "onBlur"
  });

  const onSubmit = (data) => {
    console.log(data);
    setSuccess("Registration Successful!😊");
    reset();
  };

  return (
    <div className="bg-light  p-4">
       <form onSubmit={handleSubmit(onSubmit)}>
      <FormInput 
        label="Full Name" 
        name="FullName" 
        register={register} 
        placeholder="Enter your name" 
        error={errors.FullName} 
      />
      <FormInput 
        label="Email" 
        name="Email" 
        register={register} 
        type="email" 
        placeholder="you@example.com" 
        error={errors.Email} 
      />
      <FormInput 
        label="Password" 
        name="password" 
        register={register} 
        type="password" 
        placeholder="Enter password" 
        error={errors.password} 
      />
      <FormInput 
        label="Confirm Password" 
        name="confirmPassword" 
        register={register} 
        type="password" 
        placeholder="Confirm password" 
        error={errors.confirmPassword} 
      />
      <div className="mb-3 form-check">
        <input type="checkbox" {...register("terms")} className="form-check-input" />
        <label className="form-check-label">Accept Terms & Conditions</label>
        {errors.terms && <p className="text-danger">{errors.terms.message}</p>}
      </div>
      <button type="submit" className="btn btn-primary">Submit</button>
      {success && <p className="text-success mt-3">{success}</p>}
    </form>
    </div>
  );
}