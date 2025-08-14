import axios from 'axios';

const uploadToCloudinary = async (file) => {
  // Check if Cloudinary is configured
  if (!process.env.REACT_APP_CLOUDINARY_CLOUD_NAME) {
    throw new Error('Cloudinary is not configured. Please use an online image URL instead.');
  }

  const form = new FormData();
  form.append('file', file);
  form.append('upload_preset', 'products');

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/upload`,
      form
    );

    if (response.status === 200 && response.data.url) {
      return response.data.url;
    } else {
      throw new Error('Failed to upload image to Cloudinary');
    }
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Cloudinary authentication failed. Please check your credentials or use an online image URL.');
    }
    throw new Error('Error during image upload: ' + error.message);
  }
};

export default uploadToCloudinary;
