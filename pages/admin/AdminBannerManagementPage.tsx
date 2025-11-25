import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Banner } from '../../types';
import { UploadCloudIcon, Trash2Icon } from '../../components/icons';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const AdminBannerManagementPage: React.FC = () => {
    const { banners, updateBanners, showToast } = useAppContext();
    const [localBanners, setLocalBanners] = useState<Banner[]>(banners);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, bannerId: number) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                showToast('Image size should be less than 2MB.', 'error');
                return;
            }
            const base64Url = await fileToBase64(file);
            setLocalBanners(prevBanners =>
                prevBanners.map(banner =>
                    banner.id === bannerId ? { ...banner, imageUrl: base64Url } : banner
                )
            );
        }
    };

    const handleCaptionChange = (e: React.ChangeEvent<HTMLInputElement>, bannerId: number) => {
        const newCaption = e.target.value;
        setLocalBanners(prevBanners =>
            prevBanners.map(banner =>
                banner.id === bannerId ? { ...banner, caption: newCaption } : banner
            )
        );
    };

    const handleDeleteBanner = (bannerId: number) => {
        setLocalBanners(prevBanners =>
            prevBanners.map(banner =>
                banner.id === bannerId ? { ...banner, imageUrl: '', caption: '' } : banner
            )
        );
    };

    const handleSaveChanges = () => {
        updateBanners(localBanners);
        showToast('Banners updated successfully!', 'success');
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div>
                <h1 className="text-3xl font-bold text-accent font-poppins">Banner Management</h1>
                <p className="text-text-light mt-1">
                    Upload and manage the promotional banners for your shop page.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {localBanners.map((banner, index) => (
                    <div key={banner.id} className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-accent mb-4">Banner {index + 1}</h2>
                        
                        {/* Image Preview */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Image Preview</label>
                            <div className="w-full h-48 flex items-center justify-center border-2 border-dashed rounded-md bg-gray-50 overflow-hidden">
                                {banner.imageUrl ? (
                                    <img src={banner.imageUrl} alt={`Banner ${index + 1} preview`} className="h-full w-full object-cover" />
                                ) : (
                                    <div className="text-center text-gray-500">
                                        <UploadCloudIcon className="mx-auto h-12 w-12" />
                                        <p>No image uploaded</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Upload & Delete */}
                        <div className="flex items-center gap-4 mb-4">
                             <label htmlFor={`banner-upload-${banner.id}`} className="flex-grow cursor-pointer bg-blue-500 text-white text-center font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                                <span>{banner.imageUrl ? 'Change Image' : 'Upload Image'}</span>
                                <input id={`banner-upload-${banner.id}`} type="file" className="sr-only" accept="image/*" onChange={(e) => handleImageUpload(e, banner.id)} />
                            </label>
                            {banner.imageUrl && (
                                <button onClick={() => handleDeleteBanner(banner.id)} className="p-2 text-red-500 bg-red-100 rounded-full hover:bg-red-200">
                                    <Trash2Icon className="w-5 h-5" />
                                </button>
                            )}
                        </div>

                        {/* Caption Input */}
                        <div>
                            <label htmlFor={`caption-${banner.id}`} className="block text-sm font-medium text-gray-700">Caption (Optional)</label>
                            <input
                                type="text"
                                id={`caption-${banner.id}`}
                                value={banner.caption || ''}
                                onChange={(e) => handleCaptionChange(e, banner.id)}
                                placeholder="e.g., New Arrivals"
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-8">
                <button
                    onClick={handleSaveChanges}
                    className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105"
                >
                    Save Changes
                </button>
            </div>
        </div>
    );
};

export default AdminBannerManagementPage;