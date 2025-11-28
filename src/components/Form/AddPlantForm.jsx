import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { imageUploaderInImgbb } from "../../hooks";
import useAuth from './../../hooks/useAuth';
import useAxiosSecure from './../../hooks/useAxiosSecure';
import { useMutation } from '@tanstack/react-query';


const AddPlantForm = () => {
  const { user } = useAuth()
  const axiosInstance = useAxiosSecure()
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset:formReset
  } = useForm();

  const { mutate, isLoading, isError, isSuccess, data, error,reset:mutationReset } = useMutation({
    mutationFn: async (payload) => {
      const response = await axiosInstance.post("/plants", payload);
      return response
    },
    onSuccess: (data) => {
      console.log("Sucess data", data);
      mutationReset() 
    },
    onError: (error) => {
      console.log("OnError",error)
    },
    onSettled: (data, error) => {
      console.log("onSettled data",data)
       console.log("onSettled Error",error)
    
  }
  })
  console.table({isLoading, isError, isSuccess, data, error} )

  const onSubmit =async (data) => {
    const {name,category,description,price,quantity,image} = data
    const plantImg =await imageUploaderInImgbb(image);
    const plantData = {
      name,
      category,
      description,
      price : Number(price),
      quantity :Number(quantity),
      plantImg,
      seller: {
        image: user?.photoURL,
        name: user?.displayName,
        email :user?.email
    }}
    mutate(plantData)
    toast.success("Plant added successfully!");
    formReset();
    
  };

 

  return (
    <div className='w-full min-h-[calc(100vh-40px)] flex flex-col justify-center items-center text-gray-800 rounded-xl bg-gray-50'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
          {/* LEFT SIDE */}
          <div className='space-y-6'>
            {/* Name */}
            <div className='space-y-1 text-sm'>
              <label className='block text-gray-600'>Name</label>
              <input
                {...register("name", {
                  required: "Plant name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters"
                  }
                })}
                className='w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
                placeholder='Plant Name'
              />
              {errors.name && (
                <p className='text-red-500 text-sm'>{errors.name.message}</p>
              )}
            </div>

            {/* Category */}
           

           
            <div className='space-y-1 text-sm'>
              <label className='block text-gray-600'>Category</label>
              <select
                {...register("category", { required: "Category is required" })}
                className='w-full px-4 py-3 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
              >
                <option value=''>Select a category</option>
                <option value='Indoor'>Indoor</option>
                <option value='Outdoor'>Outdoor</option>
                <option value='Succulent'>Succulent</option>
                <option value='Flowering'>Flowering</option>
              </select>
              {errors.category && (
                <p className='text-red-500 text-sm'>{errors.category.message}</p>
              )}
            </div>
            

            {/* Description */}
            <div className='space-y-1 text-sm'>
              <label className='block text-gray-600'>Description</label>

              <textarea
                {...register("description", {
                  required: "Description is required",
                  minLength: {
                    value: 10,
                    message: "Description must be at least 10 characters"
                  }
                })}
                placeholder='Write plant description here...'
                className='block w-full h-32 px-4 py-3 text-gray-800 border border-lime-300 rounded-md bg-white focus:outline-lime-500'
              ></textarea>
              {errors.description && (
                <p className='text-red-500 text-sm'>{errors.description.message}</p>
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className='space-y-6 flex flex-col'>
            {/* Price & Quantity */}
            <div className='flex justify-between gap-2'>
              {/* Price */}
              <div className='space-y-1 text-sm w-full'>
                <label className='block text-gray-600'>Price</label>
                <input
                  {...register("price", {
                    required: "Price is required",
                    valueAsNumber: true,
                    min: { value: 1, message: "Price must be at least 1" }
                  })}
                  className='w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
                  type='number'
                  placeholder='Price per unit'
                />
                {errors.price && (
                  <p className='text-red-500 text-sm'>{errors.price.message}</p>
                )}
              </div>

              {/* Quantity */}
              <div className='space-y-1 text-sm w-full'>
                <label className='block text-gray-600'>Quantity</label>
                <input
                  {...register("quantity", {
                    required: "Quantity is required",
                    valueAsNumber: true,
                    min: { value: 1, message: "Minimum quantity is 1" }
                  })}
                  className='w-full px-4 py-3 text-gray-800 border border-lime-300 focus:outline-lime-500 rounded-md bg-white'
                  type='number'
                  placeholder='Available quantity'
                />
                {errors.quantity && (
                  <p className='text-red-500 text-sm'>
                    {errors.quantity.message}
                  </p>
                )}
              </div>
            </div>

            {/* Image Upload */}
            <div className='p-4 w-full m-auto rounded-lg grow'>
              <label className='file_upload px-5 py-3 relative border-4 border-dotted border-gray-300 rounded-lg block cursor-pointer'>

                <input
                  {...register("image", {
                    required: "Image is required"
                  })}
                  className='text-sm cursor-pointer hidden'
                  type='file'
                  accept='image/*'
                />

                <div className='text-center'>
                  <div className='bg-lime-500 text-white border border-gray-300 rounded font-semibold cursor-pointer p-1 px-3 hover:bg-lime-600 inline-block'>
                    Upload Image
                  </div>
                </div>
              </label>

              {errors.image && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.image.message}
                </p>
              )}

              {/* Image Preview */}
              {preview && (
                <img
                  src={preview}
                  alt='preview'
                  className='w-32 h-32 mt-3 rounded-md object-cover border'
                />
              )}
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full p-3 mt-5 text-center font-medium text-white transition duration-200 rounded shadow-md bg-lime-500 hover:bg-lime-600'
            >
              Save & Continue
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPlantForm;
