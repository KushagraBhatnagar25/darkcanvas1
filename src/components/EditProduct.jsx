
import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

const EditProductForm = ({ productId, onClose, refreshProducts }) => {
  const [product, setProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    // category: '',
    description: '',
    image: null,
    imagePreview: ''
  });

  useEffect(() => {
    async function fetchProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .single();

      if (data) {
        setProduct(data);
        setFormData({
          name: data.name,
          price: data.price,
          // category: data.category,
          description: data.description,
          image: null,
          imagePreview: data.image_url
        });
      } else {
        console.error(error);
      }
    }

    fetchProduct();
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      image: file,
      imagePreview: URL.createObjectURL(file)
    }));
  };

  //
  // const user = supabase.auth.getUser();
  // console.log(user);


  const handleSubmit = async (e) => {
    e.preventDefault();
    let image_url = formData.imagePreview;


    if (formData.image) {
      const { data, error } = await supabase.storage
        //  .from('product-images')
        .from('images-napps')
        .upload(`product-${productId}-${Date.now()}`, formData.image, {
          cacheControl: '3600',
          upsert: false
        });


      // ✅ Manually construct public URL
      const image_url = `https://qbluoqlhfqglztoyzqnz.supabase.co/storage/v1/object/public/images-napps/products${data.path}`;
      console.log("✅ Public image URL:", image_url);
    }

    const { error } = await supabase
      .from('products') // fixed: correct table
      // .from('images-napps')
      .update({
        name: formData.name,
        price: formData.price,
        // category: formData.category,
        description: formData.description,
        image_url
      })
      .eq('id', productId);

    if (!error) {
      alert('Product updated successfully');
      // refreshProducts();
      onClose();
    } else {
      alert('Error updating product');
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <>

      <form onSubmit={handleSubmit} className="bg-dark-100 space-y-4 p-2 rounded-xl shadow-md max-w-md mx-auto ">
        <div className='className="bg-dark-100 border border-olive/10 rounded-lg p-3'>
          <label className="block text-sm font-medium ">Product Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded " style={{ background: 'black',}}
             
          />
        </div>

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-3">
          <label className="block text-sm font-medium  p-1">Price</label>
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded " style={{ background: 'black' }}
          />
        </div>

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-3">
          <label className="block text-sm font-medium p-1">Description</label>
          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded " style={{ background: 'black' }}
          />
        </div>

        {/* <div className="bg-dark-100 border border-olive/10 rounded-lg p-3">
          <label className="block text-sm font-medium pt-1">Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} style={{ backgroundColor: 'black' }} />
          {formData.imagePreview && (
            <img
              src={formData.imagePreview}
              alt="Preview"
              className="mt-2 rounded h-24 object-cover " style={{ background: 'black' }}
            />
          )}
        </div> */}

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-3">
          <label className="block text-sm font-medium pt-1 mb-1">Image</label>
          <label
            htmlFor="file-upload"
            className="inline-block cursor-pointer font-semibold text-black  border-olive/10 text-xs"
            style={{
              backgroundColor:'rgb(26 26 26 / var(--tw-bg-opacity, 1))',
              padding: '8px 14px',
              borderRadius: '8px',
              display: 'inline-block',
              border:'1px solid black'
            }}
          >
            Choose Image
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          {formData.imagePreview && (
            <img
              src={formData.imagePreview}
              alt="Preview"
              className="mt-2 rounded h-24 object-cover"
              style={{ background: 'black' }}
            />
          )}
        </div>


        <div className="flex justify-end pt-4 ">
          <button style={{ color: 'black', background: 'rgb(112 130 56 / var(--tw-bg-opacity, 1))' }}
            type="submit"
            className="  hover:bg-olive-dark text-dark font-medium font-serif rounded-lg p-3 "
          >
            Update Product
          </button>
        </div>
      </form>
    </>

  );
};

export default EditProductForm;


