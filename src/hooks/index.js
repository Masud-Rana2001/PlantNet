
import axios from 'axios'

export const imageUploaderInImgbb = async (imageData) => {
  
  try {
    
    
    const formData = new FormData();
    formData.append("image", imageData[0]);
    const result = await axios.post(`https://api.imgbb.com/1/upload?expiration=600&key=${import.meta.env.VITE_IMGBB_API_KEY}`,formData);
    
    return result?.data.data.display_url
    
  } catch (error) {
     console.log('error', error)
  }
  
};


