import React, { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const ImageUpload = ({ 
  value, 
  onChange, 
  label = "Image", 
  required = false,
  multiple = false,
  preview = true,
  className = ""
}) => {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(value || "");
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (multiple) {
      handleMultipleUpload(files);
    } else {
      handleSingleUpload(files[0]);
    }
  };

  const handleSingleUpload = async (file) => {
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size too large. Maximum size is 10MB.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await mockApi.uploadImage(formData);
      if (response.success) {
        const imageUrl = response.data.url;
        setPreviewUrl(imageUrl);
        onChange(imageUrl);
        toast.success('Image uploaded successfully!');
      } else {
        toast.error(response.message || 'Failed to upload image');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleMultipleUpload = async (files) => {
    const fileArray = Array.from(files);
    
    // Validate all files
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    for (const file of fileArray) {
      if (!allowedTypes.includes(file.type)) {
        toast.error(`${file.name}: Invalid file type`);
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
        const imageUrls = response.data.images.map(img => img.url);
        const allUrls = Array.isArray(value) ? [...value, ...imageUrls] : imageUrls;
        onChange(allUrls.join(', '));
        toast.success(`${imageUrls.length} image(s) uploaded successfully!`);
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

  const handleRemove = () => {
    setPreviewUrl("");
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Update preview when value changes externally
  React.useEffect(() => {
    if (value) {
      setPreviewUrl(value);
    }
  }, [value]);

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
          multiple={multiple}
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Upload Button and Preview */}
        {!previewUrl ? (
          <div
            onClick={handleButtonClick}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
          >
            <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-gray-600 mb-2">
              Click to upload {multiple ? 'images' : 'an image'}
            </p>
            <p className="text-xs text-gray-500">
              JPEG, PNG, GIF, or WebP (max 10MB)
            </p>
            {uploading && (
              <div className="mt-4">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
                <p className="text-sm text-gray-600 mt-2">Uploading...</p>
              </div>
            )}
          </div>
        ) : (
          <div className="relative">
            {preview && (
              <div className="relative inline-block">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="max-w-full h-64 object-cover border border-gray-200 rounded-lg"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%23f3f4f6"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-family="sans-serif" font-size="14"%3EImage not found%3C/text%3E%3C/svg%3E';
                  }}
                />
                <button
                  type="button"
                  onClick={handleRemove}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  disabled={uploading}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
            <div className="mt-3 flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleButtonClick}
                disabled={uploading}
                className="flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                {uploading ? "Uploading..." : "Change Image"}
              </Button>
              {previewUrl && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRemove}
                  disabled={uploading}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <X className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              )}
            </div>
            {previewUrl && (
              <p className="text-xs text-gray-500 mt-2 break-all">
                {previewUrl}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;

