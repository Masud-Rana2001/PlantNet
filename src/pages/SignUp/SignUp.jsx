import { Link, useLocation, useNavigate } from 'react-router'
import { FcGoogle } from 'react-icons/fc'
import useAuth from '../../hooks/useAuth'
import { toast } from 'react-hot-toast'
import { TbFidgetSpinner } from 'react-icons/tb'
import { useForm } from "react-hook-form"
import { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { imageUploaderInImgbb } from '../../hooks'

const SignUp = () => {
  const { createUser, updateUserProfile, signInWithGoogle, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state || '/';

  const onSubmit = async (data) => {
    try {
      const { name, email, password, image } = data;
      

     

      let imageUrl = await imageUploaderInImgbb(image);
      console.log(imageUrl)

      // 1️⃣ Create Account
      const result = await createUser(email, password);

      // 2️⃣ Update Profile
      await updateUserProfile(name, imageUrl);

      toast.success("Signup Successful!");
      reset();
      navigate(from, { replace: true });

    } catch (err) {
      console.log(err);
      toast.error(err?.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      navigate(from, { replace: true });
      toast.success('Signup Successful');
    } catch (err) {
      console.log(err);
      toast.error(err?.message);
    }
  };

  return (
    <div className='flex justify-center items-center min-h-screen bg-white'>
      <div className='flex flex-col max-w-md p-6 rounded-md sm:p-10 bg-gray-100 text-gray-900'>
        <div className='mb-8 text-center'>
          <h1 className='my-3 text-4xl font-bold'>Sign Up</h1>
          <p className='text-sm text-gray-400'>Welcome to PlantNet</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>

          {/* Name */}
          <div>
            <label className='block mb-1 text-sm'>Full Name</label>
            <input
              type='text'
              {...register("name", {
                required: "Name is required",
                minLength: { value: 3, message: "Minimum 3 characters required" }
              })}
              placeholder='Enter your name'
              className='w-full px-3 py-2 border rounded-md bg-gray-200 border-gray-300'
            />
            {errors.name && (
              <p className='text-red-500 text-sm'>{errors.name.message}</p>
            )}
          </div>

          {/* Image */}
          <div>
            <label className='block mb-1 text-sm'>Profile Image</label>
            <input
              type='file'
              accept="image/*"
              {...register("image")}
              className='block w-full text-sm bg-gray-100 border border-dashed border-lime-300 rounded-md p-2 cursor-pointer'
            />
          </div>

          {/* Email */}
          <div>
            <label className='block mb-1 text-sm'>Email</label>
            <input
              type='email'
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                  message: "Enter a valid email address"
                }
              })}
              placeholder='Enter your email'
              className='w-full px-3 py-2 border rounded-md bg-gray-200 border-gray-300'
            />
            {errors.email && (
              <p className='text-red-500 text-sm'>{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className='block mb-1 text-sm'>Password</label>

            <div className='relative'>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/,
                    message:
                      "Password must include uppercase, lowercase, number & special character"
                  }
                })}
                placeholder='*******'
                className='w-full px-3 py-2 pr-10 border rounded-md bg-gray-200 border-gray-300'
              />

              {/* Eye Icon */}
              <span
                className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={22} />
                ) : (
                  <AiOutlineEye size={22} />
                )}
              </span>
            </div>

            {errors.password && (
              <p className='text-red-500 text-sm'>{errors.password.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type='submit'
            className='bg-lime-500 w-full rounded-md py-3 text-white'
          >
            {loading ? (
              <TbFidgetSpinner className='animate-spin m-auto' />
            ) : (
              "Continue"
            )}
          </button>
        </form>

        {/* Social Login */}
        <div className='flex items-center pt-4 space-x-1'>
          <div className='flex-1 h-px bg-gray-300'></div>
          <p className='px-3 text-sm text-gray-400'>
            Signup with social accounts
          </p>
          <div className='flex-1 h-px bg-gray-300'></div>
        </div>

        <div
          onClick={handleGoogleSignIn}
          className='flex justify-center items-center space-x-2 border m-3 p-2 border-gray-300 rounded cursor-pointer'
        >
          <FcGoogle size={32} />
          <p>Continue with Google</p>
        </div>

        <p className='px-6 text-sm text-center text-gray-400'>
          Already have an account?{" "}
          <Link to='/login' className='hover:text-lime-500'>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
