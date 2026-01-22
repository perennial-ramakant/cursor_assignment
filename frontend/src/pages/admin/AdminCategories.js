import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Edit, Trash2 } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const AdminCategories = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    subcategories: "",
  });

  useEffect(() => {
    const adminToken = localStorage.getItem("admin-token");
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }
    loadCategories();
  }, [navigate]);

  const loadCategories = async () => {
    try {
      const response = await mockApi.getCategories();
      if (response.success) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error("Error loading categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      image: "",
      subcategories: "",
    });
    setIsEditMode(false);
    setEditingCategoryId(null);
  };

  const populateFormForEdit = (category) => {
    setFormData({
      name: category.name || "",
      description: category.description || "",
      image: category.image || "",
      subcategories: category.subcategories?.join(", ") || "",
    });
    setIsEditMode(true);
    setEditingCategoryId(category.id);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleEdit = (category) => {
    populateFormForEdit(category);
    setIsDialogOpen(true);
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Category name is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!formData.image.trim()) {
      toast.error("Image is required");
      return false;
    }
    if (!formData.subcategories.trim()) {
      toast.error("At least one subcategory is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Parse subcategories from comma-separated string
      const subcategories = formData.subcategories.split(",").map((s) => s.trim()).filter((s) => s);

      const categoryData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        image: formData.image.trim(),
        subcategories,
      };

      let response;
      if (isEditMode && editingCategoryId) {
        response = await mockApi.updateCategory(editingCategoryId, categoryData);
        if (response.success) {
          toast.success("Category updated successfully!");
        }
      } else {
        response = await mockApi.addCategory(categoryData);
        if (response.success) {
          toast.success("Category created successfully!");
        }
      }
      
      if (response.success) {
        setIsDialogOpen(false);
        resetForm();
        loadCategories();
      } else {
        toast.error(response.message || `Failed to ${isEditMode ? 'update' : 'create'} category`);
      }
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'creating'} category:`, error);
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} category. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!categoryToDelete) return;

    setIsDeleting(true);
    try {
      const response = await mockApi.deleteCategory(categoryToDelete.id);
      if (response.success) {
        toast.success("Category deleted successfully");
        loadCategories();
        setDeleteDialogOpen(false);
        setCategoryToDelete(null);
      } else {
        toast.error(response.message || "Failed to delete category");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Failed to delete category. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6" data-testid="admin-categories">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Categories</h1>
            <p className="text-gray-600">Manage product categories</p>
          </div>
          <Button
            className="bg-black hover:bg-gray-800 text-white"
            onClick={() => {
              resetForm();
              setIsDialogOpen(true);
            }}
            data-testid="add-category-button"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Category
          </Button>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div key={category.id} className="bg-white rounded-none border border-gray-200 shadow-sm overflow-hidden hover:shadow-md hover:border-gray-300 transition-all duration-300" data-testid={`category-${category.id}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{category.description}</p>
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-2">Subcategories:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.subcategories?.map((sub) => (
                        <span key={sub} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-none border border-gray-200">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleEdit(category)}
                      data-testid={`edit-category-${category.id}`}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:text-red-700 border-red-200 hover:bg-red-50"
                      onClick={() => handleDeleteClick(category)}
                      data-testid={`delete-category-${category.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Category Dialog */}
        <Dialog 
          open={isDialogOpen} 
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              resetForm();
            }
          }}
        >
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{isEditMode ? "Edit Category" : "Add New Category"}</DialogTitle>
              <DialogDescription>
                {isEditMode 
                  ? "Update the category details below. All fields are required."
                  : "Fill in the details to create a new category. All fields are required."
                }
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="e.g., Women's Wear"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Describe the category..."
                  rows={3}
                  required
                />
              </div>

              <ImageUpload
                label="Category Image"
                value={formData.image}
                onChange={(value) => handleInputChange("image", value)}
                required
              />

              <div className="space-y-2">
                <Label htmlFor="subcategories">Subcategories (comma-separated) *</Label>
                <Input
                  id="subcategories"
                  value={formData.subcategories}
                  onChange={(e) => handleInputChange("subcategories", e.target.value)}
                  placeholder="e.g., Kurtas, Short Kurtis, Tops, Pants"
                  required
                />
                <p className="text-xs text-gray-500">
                  Separate multiple subcategories with commas
                </p>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    resetForm();
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-black hover:bg-gray-800 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting 
                    ? (isEditMode ? "Updating..." : "Creating...") 
                    : (isEditMode ? "Update Category" : "Create Category")
                  }
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Category</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete <strong>{categoryToDelete?.name}</strong>? 
                This action cannot be undone and will permanently remove this category from your system.
                {categoryToDelete && categoryToDelete.subcategories && categoryToDelete.subcategories.length > 0 && (
                  <span className="block mt-2 text-sm">
                    This category has {categoryToDelete.subcategories.length} subcategor{categoryToDelete.subcategories.length === 1 ? 'y' : 'ies'}.
                  </span>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isDeleting ? "Deleting..." : "Delete Category"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminCategories;
