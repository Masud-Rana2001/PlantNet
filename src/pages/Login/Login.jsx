import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/Shared/LoadingSpinner'
import useAuth from '../../hooks/useAuth'
import { FcGoogle } from 'react-icons/fc'
import { TbFidgetSpinner } from 'react-icons/tb'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const Login = () => {
  const { signIn, signInWithGoogle, loading, user, setLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [showPassword, setShowPassword] = useState(false)

  const from = location.state || '/'

  if (loading) return <LoadingSpinner />
  if (user) return <Navigate to={from} replace={true} />

  // FORM SUBMIT
  const onSubmit = async (data) => {
    const { email, password } = data

    try {
      await signIn(email, password)
      navigate(from, { replace: true })
      toast.success('Login Successful')
    } catch (err) {
      console.log(err)
      toast.error(err?.message)
    }
  }

  // GOOGLE LOGIN
  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle()
      navigate(from, { replace: true })
      toast.success('Login Successful')
    } catch (err) {
      console.log(err)
      setLoading(false)
      toast.error(err?.message)
    }
  }

  return (
    <div className='flex justify-center items-center min-h-screen bg-white'>
      <div className='flex flex-col max-w-md p-6 rounded-md sm:p-10 bg-gray-100 text-gray-900'>
        <div className='mb-8 text-center'>
          <h1 className='my-3 text-4xl font-bold'>Log In</h1>
          <p className='text-sm text-gray-400'>Sign in to access your account</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>

          {/* EMAIL */}
          <div>
            <label className='block mb-2 text-sm'>Email address</label>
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

          {/* PASSWORD */}
          <div>
            <label className='text-sm mb-2 block'>Password</label>

            <div className="relative">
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

              {/* Show/Hide Password */}
              <span
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-2.5 text-gray-600 cursor-pointer'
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

          {/* SUBMIT */}
          <button
            type='submit'
            className='bg-lime-500 w-full rounded-md py-3 text-white'
          >
            {loading ? <TbFidgetSpinner className='animate-spin m-auto' /> : 'Continue'}
          </button>
        </form>

        {/* FORGOT PASSWORD */}
        <div className='space-y-1 mt-1'>
          <button className='text-xs hover:underline hover:text-lime-500 text-gray-400'>
            Forgot password?
          </button>
        </div>

        {/* SOCIAL LOGIN */}
        <div className='flex items-center pt-4 space-x-1'>
          <div className='flex-1 h-px bg-gray-300'></div>
          <p className='px-3 text-sm text-gray-400'>Login with social accounts</p>
          <div className='flex-1 h-px bg-gray-300'></div>
        </div>

        <div
          onClick={handleGoogleSignIn}
          className='flex justify-center items-center space-x-2 border m-3 p-2 rounded border-gray-300 cursor-pointer'
        >
          <FcGoogle size={32} />
          <p>Continue with Google</p>
        </div>

        {/* SIGNUP LINK */}
        <p className='px-6 text-sm text-center text-gray-400'>
          Don&apos;t have an account yet?{' '}
          <Link
            state={from}
            to='/signup'
            className='hover:underline hover:text-lime-500 text-gray-600'
          >
            Sign up
          </Link>
          
        </p>
      </div>
    </div>
  )
}

export default Login
