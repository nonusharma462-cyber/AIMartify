import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Product } from '../../types';
import { UploadCloudIcon, XIcon, EditIcon, Trash2Icon } from '../../components/icons';

const AdminProductsPage: React.FC = () => {
    const { products, categories, addProduct, updateProduct, deleteProduct, showToast, bundleOffers } = useAppContext();
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);

    const getCategoryName = (categoryId: number) => {
        return categories.find(c => c.id === categoryId)?.name || 'Uncategorized';
    }

    const openModal = (product: Partial<Product> | null = null) => {
        setCurrentProduct(product || {
            name: '', categoryId: categories[0]?.id || 1, sellingPrice: 0, costOfProduct: 0, comparePrice: 0, deliveryCost: 0, rating: 0, imageUrls: [], videoUrl: '', shortDescription: '', longDescription: '', tags: [], relatedDiseases: [], status: 'Active', stock: 0, bundleOfferId: undefined, freeDeliveryOnTwo: false,
        });
        setIsModalOpen(true);
    };
    
    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentProduct(null);
    };

    const handleSave = (productData: Partial<Product>) => {
        try {
             if (!productData.name || !productData.sellingPrice || !productData.shortDescription || !productData.longDescription || (productData.imageUrls && productData.imageUrls.length === 0)) {
                showToast('Please fill all required fields and upload at least one image.', 'error');
                return;
            }
            if (productData.id) {
                updateProduct(productData as Product);
                showToast('Product updated successfully.', 'success');
            } else {
                addProduct(productData as Omit<Product, 'id'>);
                showToast('Product added successfully.', 'success');
            }
        } catch(e) {
            showToast('Operation failed. Please try again.', 'error');
        }
        closeModal();
    };

    const handleDelete = (productId: number) => {
        if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
            const success = deleteProduct(productId);
            if (success) {
                showToast('Product deleted successfully.', 'success');
            }
            // Error toasts are handled within the deleteProduct function itself.
        }
    };


    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-accent font-poppins">Manage Products</h1>
                <button onClick={() => openModal()} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">
                    Add New Product
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Product Name</th>
                            <th scope="col" className="px-6 py-3">Sell Price</th>
                            <th scope="col" className="px-6 py-3">Cost</th>
                            <th scope="col" className="px-6 py-3">Profit</th>
                            <th scope="col" className="px-6 py-3">Stock</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => {
                            const profit = product.sellingPrice - product.costOfProduct;
                            return (
                                <tr key={product.id} className="bg-white border-b hover:bg-gray-50 transition-colors duration-300">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap flex items-center gap-3">
                                        <img src={product.imageUrls[0]} alt={product.name} className="w-10 h-10 object-cover rounded-md"/>
                                        {product.name}
                                    </th>
                                    <td className="px-6 py-4">₹{product.sellingPrice.toLocaleString('en-IN')}</td>
                                    <td className="px-6 py-4">₹{product.costOfProduct.toLocaleString('en-IN')}</td>
                                    <td className={`px-6 py-4 font-semibold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        ₹{profit.toLocaleString('en-IN')}
                                    </td>
                                    <td className="px-6 py-4">{product.stock}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${product.status === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-700'}`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <button onClick={() => openModal(product)} className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition-colors" title="Edit Product">
                                            <EditIcon className="w-5 h-5"/>
                                        </button>
                                        <button onClick={() => handleDelete(product.id)} className="p-2 rounded-full text-red-600 hover:bg-red-100 transition-colors" title="Delete Product">
                                            <Trash2Icon className="w-5 h-5"/>
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {isModalOpen && currentProduct && (
                <ProductFormModal product={currentProduct} categories={categories} onSave={handleSave} onClose={closeModal} />
            )}
        </div>
    );
};

// This component is defined outside AdminPage to avoid re-rendering issues.
const ProductFormModal: React.FC<{ product: Partial<Product>, categories: any[], onSave: (product: Partial<Product>) => void, onClose: () => void }> = ({ product, categories, onSave, onClose }) => {
    const { bundleOffers } = useAppContext();
    const [formData, setFormData] = useState({ ...product, imageUrls: product.imageUrls || [] });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setFormData(prev => ({...prev, [name]: checked }));
            return;
        }

        let numValue = ['sellingPrice', 'costOfProduct', 'comparePrice', 'deliveryCost', 'rating', 'stock', 'categoryId', 'bundleOfferId'].includes(name) ? parseFloat(value) : value;

        if (name === 'bundleOfferId' && numValue === 0) {
            numValue = undefined;
        }

        setFormData(prev => ({ ...prev, [name]: numValue }));
    };
    
    const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, tags: e.target.value.split(',').map(tag => tag.trim()) }));
    };

    const handleRelatedDiseasesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, relatedDiseases: e.target.value.split(',').map(tag => tag.trim()) }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    const bundleOptions = [
        { value: 0, label: 'No Bundle Offer' },
        ...bundleOffers.map(b => ({ value: b.id, label: b.description }))
    ];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <form onSubmit={handleSubmit} className="p-6">
                    <h2 className="text-2xl font-bold text-accent mb-4">{product.id ? 'Edit Product' : 'Add New Product'}</h2>
                    <div className="space-y-4">
                        <MultiImageUpload imageUrls={formData.imageUrls || []} setFormData={setFormData} />
                        <InputField label="Name" name="name" value={formData.name || ''} onChange={handleChange} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <SelectField label="Category" name="categoryId" value={String(formData.categoryId)} onChange={handleChange} options={categories.map(c => ({value: c.id, label: c.name}))} />
                             <InputField label="Stock Quantity" name="stock" type="number" value={String(formData.stock || 0)} onChange={handleChange} />
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg border">
                             <h3 className="font-semibold text-lg mb-2 text-gray-700">Pricing & Delivery</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField label="Cost of Product (Admin only)" name="costOfProduct" type="number" value={String(formData.costOfProduct || 0)} onChange={handleChange} />
                                <InputField label="Selling Price (Customer-facing)" name="sellingPrice" type="number" value={String(formData.sellingPrice || 0)} onChange={handleChange} />
                                <InputField label="Compare Price (Strikethrough)" name="comparePrice" type="number" value={String(formData.comparePrice || 0)} onChange={handleChange} required={false} />
                                <InputField label="Delivery Cost" name="deliveryCost" type="number" value={String(formData.deliveryCost || 0)} onChange={handleChange} />
                            </div>
                        </div>
                         <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                             <h3 className="font-semibold text-lg mb-2 text-yellow-800">Bundle Offer</h3>
                             <SelectField label="Select a Bundle" name="bundleOfferId" value={String(formData.bundleOfferId || 0)} onChange={handleChange} options={bundleOptions} />
                        </div>
                        <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                            <ToggleField 
                                label="Enable Free Delivery on 2+ Items?"
                                name="freeDeliveryOnTwo"
                                checked={!!formData.freeDeliveryOnTwo}
                                onChange={handleChange}
                                description="If enabled, buying 2 or more of this item grants free delivery for the entire order."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <InputField label="Rating (0-5)" name="rating" type="number" step="0.1" value={String(formData.rating || 0)} onChange={handleChange} />
                           <SelectField label="Status" name="status" value={formData.status || 'Active'} onChange={handleChange} options={[{value: 'Active', label: 'Active'}, {value: 'Inactive', label: 'Inactive'}]} />
                        </div>
                        <VideoUploadField videoUrl={formData.videoUrl} setFormData={setFormData} />
                        <TextAreaField label="Short Description" name="shortDescription" value={formData.shortDescription || ''} onChange={handleChange} />
                        <TextAreaField label="Long Description" name="longDescription" value={formData.longDescription || ''} onChange={handleChange} />
                        <InputField label="Tags (comma-separated)" name="tags" value={formData.tags?.join(', ') || ''} onChange={handleTagsChange} />
                        <InputField label="Related Diseases (comma-separated)" name="relatedDiseases" value={formData.relatedDiseases?.join(', ') || ''} onChange={handleRelatedDiseasesChange} required={false} />
                    </div>
                    <div className="mt-6 flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 shadow-md hover:shadow-lg transition-shadow">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 shadow-md hover:shadow-lg transition-shadow">Save Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const MultiImageUpload: React.FC<{imageUrls: string[], setFormData: React.Dispatch<React.SetStateAction<any>>}> = ({ imageUrls, setFormData }) => {
    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const base64Urls = await Promise.all(files.map(fileToBase64));
            setFormData((prev: any) => ({ ...prev, imageUrls: [...(prev.imageUrls || []), ...base64Urls] }));
        }
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setFormData((prev: any) => ({
            ...prev,
            imageUrls: prev.imageUrls.filter((_: any, index: number) => index !== indexToRemove),
        }));
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <UploadCloudIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600 justify-center">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-teal-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                            <span>Upload files</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*" onChange={handleImageUpload} />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                </div>
            </div>
             {imageUrls.length > 0 && (
                <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                    {imageUrls.map((url, index) => (
                        <div key={index} className="relative group">
                            <img src={url} alt={`Preview ${index}`} className="h-24 w-full object-cover rounded-md" />
                            <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                className="absolute top-0 right-0 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <XIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

const VideoUploadField: React.FC<{
    videoUrl: string | undefined;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
}> = ({ videoUrl, setFormData }) => {
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            // In a real app, you'd upload this to a server/CDN.
            // For this demo, we use a local blob URL, which is temporary.
            setIsUploading(true);
            const objectUrl = URL.createObjectURL(file);
            setFormData((prev: any) => ({ ...prev, videoUrl: objectUrl }));
            setIsUploading(false);
        }
    };

    const handleRemoveVideo = () => {
        if (videoUrl && videoUrl.startsWith('blob:')) {
            URL.revokeObjectURL(videoUrl);
        }
        setFormData((prev: any) => ({ ...prev, videoUrl: '' }));
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700">Product Video (5-10 mins)</label>
            {!videoUrl ? (
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        <UploadCloudIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                            <label htmlFor="video-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-teal-700">
                                <span>Upload a video file</span>
                                <input id="video-upload" name="video-upload" type="file" className="sr-only" accept="video/mp4,video/webm,video/mov" onChange={handleVideoUpload} ref={fileInputRef} disabled={isUploading} />
                            </label>
                        </div>
                        <p className="text-xs text-gray-500">{isUploading ? 'Processing...' : 'MP4, MOV, WEBM'}</p>
                    </div>
                </div>
            ) : (
                <div className="mt-2 relative group">
                    <video src={videoUrl} controls className="w-full h-auto rounded-md max-h-64 bg-black" />
                    <button
                        type="button"
                        onClick={handleRemoveVideo}
                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove video"
                    >
                        <XIcon className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
};


// Helper components for the form modal
const baseInputClasses = "mt-1 block w-full px-3 py-2.5 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-[15px]";

const InputField: React.FC<{label: string, name: string, value: string, onChange: any, type?: string, step?: string, required?: boolean}> = ({label, name, value, onChange, type='text', step, required=true}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} name={name} value={value} onChange={onChange} step={step} required={required} className={baseInputClasses}/>
    </div>
);

const TextAreaField: React.FC<{label: string, name: string, value: string, onChange: any}> = ({label, name, value, onChange}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea name={name} value={value} onChange={onChange} rows={4} required className={baseInputClasses}></textarea>
    </div>
);

const SelectField: React.FC<{label: string, name: string, value: string, onChange: any, options: {value: string | number, label: string}[]}> = ({label, name, value, onChange, options}) => (
     <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <select name={name} value={value} onChange={onChange} required className={baseInputClasses}>
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);

const ToggleField: React.FC<{label: string, name: string, checked: boolean, onChange: any, description?: string}> = ({ label, name, checked, onChange, description }) => (
    <div className="flex items-start">
        <div className="flex-grow">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
            {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
        </div>
        <div className="ml-4 flex-shrink-0">
            <label htmlFor={name} className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id={name} name={name} checked={checked} onChange={onChange} className="sr-only peer"/>
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
        </div>
    </div>
);


export default AdminProductsPage;