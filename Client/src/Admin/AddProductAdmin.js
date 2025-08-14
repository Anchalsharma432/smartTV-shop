import React, { useContext, useState } from 'react';
import { axios } from '../Utils/Axios';
import { MDBIcon } from 'mdb-react-ui-kit';
import { PetContext } from '../Context/Context';
import { useNavigate } from 'react-router-dom';
import { Input, Radio, TextArea } from '../Components/Input';
import Button from '../Components/Button';
import toast from 'react-hot-toast';

export default function AddProductAdmin() {
  const { refreshProducts } = useContext(PetContext);
  const [item, setItem] = useState({ title: '', description: '', price: '', category: '', image: '' });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageStatus, setImageStatus] = useState(true);
  const [imageUrl, setImageUrl] = useState(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setItem((prevItem) => ({ ...prevItem, [name]: value }));
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    setItem({ ...item, image: file });
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setImageUrl(objectUrl);
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setItem({ ...item, image: url });
    setImageUrl(url);
    setSelectedFile(null);
  };

  // Function to add new product to ProductDetails Array
  const handleForm = async (e) => {
    e.preventDefault();
    let imageLink = '';
    
    if (selectedFile) {
      // For local images, we'll use a placeholder path that you can replace
      // You can manually copy the file to the public/images/products folder
      imageLink = `/images/products/${selectedFile.name}`;
      toast.success('File selected. Please manually copy the file to Client/public/images/products/ folder.');
    } else if (item.image && item.image.startsWith('http')) {
      // Use the URL directly if it's a valid URL
      imageLink = item.image;
    } else if (item.image && item.image.startsWith('/images/')) {
      // Use the local path directly
      imageLink = item.image;
    }

    const formData = new FormData();
    formData.append('title', item.title);
    formData.append('price', item.price);
    formData.append('description', item.description);
    formData.append('category', item.category);
    formData.append('image', imageLink);

    try {
      const response = await axios.post('/api/admin/products', formData);
      if (response.status === 201) {
        toast.success(response.data.message);
        await refreshProducts();
        navigate('/dashboard/products');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create product';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="d-flex justify-content-center">
      <form
        className="dashboard-table px-5"
        style={{ width: '80%' }}
        onSubmit={handleForm}
        encType="multipart/form-data"
      >
        <h2 className="text-center">Add Product</h2>
        <div className="d-flex justify-content-evenly">
          <div className="pt-5" style={{ width: '300px' }}>
            <h4 className="text-center mb-3">Image Options</h4>
            
            {/* URL Input Option */}
            <div className="mb-4">
              <Input 
                type="text" 
                label="Image URL or Local Path" 
                name="image" 
                value={item.image} 
                onChange={handleImageUrlChange}
                placeholder="/images/products/your-image.jpg or https://via.placeholder.com/400x400?text=Product+Image"
              />
              <small className="text-muted">
                Use local paths like /images/products/your-image.jpg or online URLs
              </small>
            </div>

            {/* File Upload Option */}
            <div className="mb-3">
              <h6 className="text-center">OR Upload File</h6>
              {!selectedFile ? (
                <div
                  style={{ border: '1px dashed black', borderRadius: '10px' }}
                  className="d-flex flex-column justify-content-center align-items-center"
                >
                  <MDBIcon fas icon="file-upload" className="fs-1 pt-3" />
                  <input
                    type="file"
                    name="image"
                    onChange={handleFileInputChange}
                    style={{
                      width: '300px',
                      height: '150px',
                      position: 'absolute',
                      cursor: 'pointer',
                      opacity: '0',
                      zIndex: '1',
                    }}
                  />
                  <p className="pb-3 pt-2 px-3 text-muted text-center">
                    Drop your file here <br /> or Click to browse
                  </p>
                </div>
              ) : (
                <div className="pt-1" style={{ cursor: 'pointer', width: '300px' }}>
                  <div
                    style={{ border: '1px solid gray', borderRadius: '10px', position: 'relative' }}
                    className="d-flex flex-column justify-content-center align-items-center"
                  >
                    <img src={imageUrl} alt="Selected" className="w-50 py-3" />
                    <MDBIcon
                      fas
                      icon="times"
                      className="fs-4"
                      style={{ position: 'absolute', top: '0', right: '0', padding: '10px' }}
                      onClick={() => {
                        setSelectedFile(null);
                        setItem({ ...item, image: '' });
                      }}
                    />
                  </div>
                  <small className="text-muted">File: {selectedFile.name}</small>
                </div>
              )}
            </div>

            {/* Preview */}
            {imageUrl && (
              <div className="mt-3">
                <h6 className="text-center">Preview</h6>
                <img 
                  src={imageUrl} 
                  alt="Preview" 
                  style={{ 
                    width: '100%', 
                    height: '200px', 
                    objectFit: 'cover',
                    borderRadius: '8px',
                    border: '1px solid #ddd'
                  }} 
                />
              </div>
            )}
          </div>
          <div className="w-50 pt-4 ms-5">
            <div className="mt-3 mb-3 text-center">
              <label className="me-3 text-black">Category: </label>
              {['Indoor', 'Outdoor'].map((category) => (
                <Radio key={category} label={category} value={category} onChange={handleInputChange} />
              ))}
            </div>
            <Input type="text" label="Title" name="title" value={item.title} onChange={handleInputChange} />
            <TextArea label="Description" name="description" value={item.description} onChange={handleInputChange} />
            <Input type="number" label="Price" name="price" value={item.price} min={1} onChange={handleInputChange} />
            <div className="text-center">
              <Button type="submit" className="mb-4 w-50" color="black">
                Submit
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
