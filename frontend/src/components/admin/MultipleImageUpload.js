import React, { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const MultipleImageUpload = ({ 
  value, 
  onChange, 
  label = "Images", 
  required = false,
  className = ""
}) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Parse comma-separated string to array
  const imageUrls = value ? (typeof value === 'string' ? value.split(',').map(url => url.trim()).filter(url => url) : value) : [];

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    
    // Validate all files
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    for (const file of fileArray) {
      if (!allowedTypes.includes(file.type)) {
        toast.error(`${file.name}: Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.`);
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`${file.name}: File too large (max 10MB)`);
        return;
      }
    }

    setUploading(true);
    try {
      const formData = new FormData();
      fileArray.forEach((file) => {
        formData.append('images[]', file);
      });

      const response = await mockApi.uploadImages(formData);
      if (response.success) {
        const newUrls = response.data.images.map(img => img.url);
        const allUrls = [...imageUrls, ...newUrls];
        onChange(allUrls.join(', '));
        toast.success(`${newUrls.length} image(s) uploaded successfully!`);
      } else {
        toast.error(response.message || 'Failed to upload images');
      }
    } catch (error) {
      console.error('Error uploading images:', error);
      toast.error('Failed to upload images. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = (index) => {
    const newUrls = imageUrls.filter((_, i) => i !== index);
    onChange(newUrls.join(', '));
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <Label>
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      
      <div className="space-y-3">
        {/* File Input (hidden) */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Upload Button */}
        <div
          onClick={handleButtonClick}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400 transition-colors"
        >
          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">
            Click to upload images
          </p>
          <p className="text-xs text-gray-500">
            JPEG, PNG, GIF, or WebP (max 10MB each)
          </p>
          {uploading && (
            <div className="mt-3">
              <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
              <p className="text-sm text-gray-600 mt-2">Uploading...</p>
            </div>
          )}
        </div>

        {/* Image Previews */}
        {imageUrls.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {imageUrls.map((url, index) => (
              <div key={index} className="relative group">
                <img
                  src={url}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-32 object-cover border border-gray-200 rounded-lg"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%23f3f4f6"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-family="sans-serif" font-size="14"%3EImage not found%3C/text%3E%3C/svg%3E';
                  }}
                />
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  disabled={uploading}
                >
                  <X className="h-3 w-3" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 text-center rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  Image {index + 1}
                </div>
              </div>
            ))}
          </div>
        )}

        {imageUrls.length > 0 && (
          <p className="text-xs text-gray-500">
            {imageUrls.length} image(s) uploaded. Click to add more or hover over images to remove.
          </p>
        )}
      </div>
    </div>
  );
};

export default MultipleImageUpload;

