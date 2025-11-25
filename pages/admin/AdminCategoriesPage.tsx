

import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Category } from '../../types';
import { UploadCloudIcon, XIcon, EditIcon, Trash2Icon } from '../../components/icons';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const AdminCategoriesPage: React.FC = () => {
    const { categories, products, addCategory, updateCategory, deleteCategory, showToast } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState<Partial<Category> | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);


    const openModal = (category: Partial<Category> | null = null) => {
        setCurrentCategory(category || { name: '', imageUrl: '' });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentCategory(null);
    };

    const handleSave = (categoryData: Partial<Category>) => {
        if (!categoryData.name) {
            alert("Category name is required.");
            return;
        }
        if (!categoryData.imageUrl) {
            alert("Category image is required.");
            return;
        }

        try {
            if (categoryData.id) {
                updateCategory(categoryData as Category);
                showToast('Category updated successfully.', 'success');
            } else {
                addCategory(categoryData as Omit<Category, 'id'>);
                showToast('Category added successfully.', 'success');
            }
        } catch (error) {
            showToast('Operation failed. Please try again.', 'error');
        }
        closeModal();
    };
    
    const handleDelete = (categoryId: number) => {
        // First, check if any product is associated with this category.
        const isCategoryInUse = products.some(product => product.categoryId === categoryId);

        if (isCategoryInUse) {
            showToast('Cannot delete category. It is in use by one or more products.', 'error');
            return;
        }

        if (window.confirm("Are you sure you want to delete this category? This action cannot be undone.")) {
            setDeletingId(categoryId);
            setTimeout(() => {
                try {
                    deleteCategory(categoryId);
                    showToast('Category deleted successfully.', 'success');
                } catch (error) {
                    showToast('Delete failed. Please try again.', 'error');
                } finally {
                    setDeletingId(null);
                }
            }, 300); // Animation duration
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-accent font-poppins">Manage Categories</h1>
                <button onClick={() => openModal()} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">
                    Add New Category
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Image</th>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(category => (
                            <tr key={category.id} className={`bg-white border-b hover:bg-gray-50 transition-all duration-300 ${deletingId === category.id ? 'animate-fadeOut' : ''}`}>
                                <td className="px-6 py-4">
                                    <img src={category.imageUrl} alt={category.name} className="w-12 h-12 object-cover rounded-md" />
                                </td>
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900">{category.name}</th>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <button onClick={() => openModal(category)} className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition-colors" title="Edit Category">
                                        <EditIcon className="w-5 h-5"/>
                                    </button>
                                    <button onClick={() => handleDelete(category.id)} className="p-2 rounded-full text-red-600 hover:bg-red-100 transition-colors" title="Delete Category">
                                        <Trash2Icon className="w-5 h-5"/>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && currentCategory && (
                <CategoryFormModal category={currentCategory} onSave={handleSave} onClose={closeModal} />
            )}
        </div>
    );
};

const CategoryFormModal: React.FC<{ category: Partial<Category>, onSave: (category: Partial<Category>) => void, onClose: () => void }> = ({ category, onSave, onClose }) => {
    const [formData, setFormData] = useState(category);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <form onSubmit={handleSubmit} className="p-6">
                    <h2 className="text-2xl font-bold text-accent mb-4">{category.id ? 'Edit Category' : 'Add New Category'}</h2>
                    <div className="space-y-4">
                        <InputField label="Category Name" name="name" value={formData.name || ''} onChange={handleChange} />
                        <ImageUploadField imageUrl={formData.imageUrl || ''} setFormData={setFormData} />
                    </div>
                    <div className="mt-6 flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 shadow-md hover:shadow-lg transition-shadow">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 shadow-md hover:shadow-lg transition-shadow">Save Category</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const InputField: React.FC<{label: string, name: string, value: string, onChange: any}> = ({label, name, value, onChange}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <input 
            type="text" 
            name={name} 
            value={value} 
            onChange={onChange} 
            required 
            className="mt-1 block w-full px-3 py-2.5 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-[15px]"
        />
    </div>
);

const ImageUploadField: React.FC<{imageUrl: string, setFormData: React.Dispatch<React.SetStateAction<any>>}> = ({ imageUrl, setFormData }) => {
    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const base64Url = await fileToBase64(file);
            setFormData((prev: any) => ({ ...prev, imageUrl: base64Url }));
        }
    };

    const handleRemoveImage = () => {
        setFormData((prev: any) => ({ ...prev, imageUrl: '' }));
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category Image</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    {imageUrl ? (
                        <div className="relative group">
                            <img src={imageUrl} alt="Preview" className="h-24 mx-auto object-cover rounded-md" />
                            <button
                                type="button"
                                onClick={handleRemoveImage}
                                className="absolute top-0 right-0 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <XIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <UploadCloudIcon className="mx-auto h-12 w-12 text-gray-400" />
                    )}
                    <div className="flex text-sm text-gray-600 justify-center">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-teal-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                            <span>{imageUrl ? 'Change image' : 'Upload an image'}</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageUpload} />
                        </label>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 2MB</p>
                </div>
            </div>
        </div>
    )
}

export default AdminCategoriesPage;