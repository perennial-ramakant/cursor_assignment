import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";
import { getFirstImage } from "@/lib/imageUtils";
import MultipleImageUpload from "@/components/admin/MultipleImageUpload";

const AdminProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productOrders, setProductOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    subcategory: "",
    description: "",
    material: "",
    sizes: "",
    colors: "",
    images: "",
    featured: false,
    inStock: true,
  });

  useEffect(() => {
    const adminToken = localStorage.getItem("admin-token");
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }
    loadProducts();
    loadCategories();
  }, [navigate]);

  const loadProducts = async () => {
    try {
      const response = await mockApi.getProducts();
      if (response.success) {
        setProducts(response.data);
      }
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await mockApi.getCategories();
      if (response.success) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  };

  const loadProductOrders = async (product) => {
    if (!product) return;
    
    setLoadingOrders(true);
    try {
      const response = await mockApi.getOrders();
      if (response.success) {
        // Filter orders that contain this product
        const filteredOrders = response.data.filter(order => {
          return order.items?.some(item => 
            item.productId === product.id || 
            item.name === product.name
          );
        });
        setProductOrders(filteredOrders);
      }
    } catch (error) {
      console.error("Error loading product orders:", error);
      setProductOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setDetailDialogOpen(true);
    loadProductOrders(product);
  };

  const calculateBusinessMetrics = () => {
    if (!productOrders || productOrders.length === 0) {
      return {
        totalOrders: 0,
        totalQuantity: 0,
        totalRevenue: 0,
        averageOrderValue: 0,
      };
    }

    let totalQuantity = 0;
    let totalRevenue = 0;

    productOrders.forEach(order => {
      order.items?.forEach(item => {
        if (item.productId === selectedProduct?.id || item.name === selectedProduct?.name) {
          totalQuantity += item.quantity || 0;
          totalRevenue += (item.price || 0) * (item.quantity || 0);
        }
      });
    });

    return {
      totalOrders: productOrders.length,
      totalQuantity,
      totalRevenue,
      averageOrderValue: productOrders.length > 0 ? totalRevenue / productOrders.length : 0,
    };
  };

  const getSelectedCategory = () => {
    return categories.find((cat) => cat.name === formData.category);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCategoryChange = (categoryName) => {
    setFormData((prev) => ({ ...prev, category: categoryName, subcategory: "" }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "",
      subcategory: "",
      description: "",
      material: "",
      sizes: "",
      colors: "",
      images: "",
      featured: false,
      inStock: true,
    });
    setIsEditMode(false);
    setEditingProductId(null);
  };

  const populateFormForEdit = (product) => {
    setFormData({
      name: product.name || "",
      price: product.price?.toString() || "",
      category: product.category || "",
      subcategory: product.subcategory || "",
      description: product.description || "",
      material: product.material || "",
      sizes: product.sizes?.join(", ") || "",
      colors: product.colors?.join(", ") || "",
      images: product.images?.join(", ") || "",
      featured: product.featured || false,
      inStock: product.inStock !== undefined ? product.inStock : true,
    });
    setIsEditMode(true);
    setEditingProductId(product.id);
  };

  const handleEdit = (product) => {
    populateFormForEdit(product);
    setIsDialogOpen(true);
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return false;
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast.error("Valid price is required");
      return false;
    }
    if (!formData.category) {
      toast.error("Category is required");
      return false;
    }
    if (!formData.subcategory) {
      toast.error("Subcategory is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!formData.material.trim()) {
      toast.error("Material is required");
      return false;
    }
    if (!formData.sizes.trim()) {
      toast.error("At least one size is required");
      return false;
    }
    if (!formData.colors.trim()) {
      toast.error("At least one color is required");
      return false;
    }
    if (!formData.images.trim()) {
      toast.error("At least one image is required");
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
      // Parse arrays from comma-separated strings
      const sizes = formData.sizes.split(",").map((s) => s.trim()).filter((s) => s);
      const colors = formData.colors.split(",").map((c) => c.trim()).filter((c) => c);
      const images = formData.images.split(",").map((img) => img.trim()).filter((img) => img);

      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        category: formData.category,
        subcategory: formData.subcategory,
        description: formData.description.trim(),
        material: formData.material.trim(),
        sizes,
        colors,
        images,
        featured: formData.featured,
        inStock: formData.inStock,
      };

      let response;
      if (isEditMode && editingProductId) {
        response = await mockApi.updateProduct(editingProductId, productData);
        if (response.success) {
          toast.success("Product updated successfully!");
        }
      } else {
        response = await mockApi.addProduct(productData);
        if (response.success) {
          toast.success("Product created successfully!");
        }
      }
      
      if (response.success) {
        setIsDialogOpen(false);
        resetForm();
        loadProducts();
      } else {
        toast.error(response.message || `Failed to ${isEditMode ? 'update' : 'create'} product`);
      }
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'creating'} product:`, error);
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} product. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;

    setIsDeleting(true);
    try {
      const response = await mockApi.deleteProduct(productToDelete.id);
      if (response.success) {
        toast.success("Product deleted successfully");
        loadProducts();
        setDeleteDialogOpen(false);
        setProductToDelete(null);
      } else {
        toast.error(response.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6" data-testid="admin-products">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Products</h1>
            <p className="text-gray-600">Manage your product inventory</p>
          </div>
          <Button
            className="bg-black hover:bg-gray-800 text-white"
            onClick={() => {
              resetForm();
              setIsDialogOpen(true);
            }}
            data-testid="add-product-button"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Product
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12"
            data-testid="search-products"
          />
        </div>

        {/* Products Table */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : (
          <div className="bg-white rounded-none border border-gray-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-200" data-testid={`product-row-${product.id}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={getFirstImage(product)}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => handleViewDetails(product)}
                            title="Click to view details"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
                            }}
                          />
                          <div>
                            <p 
                              className="font-medium text-gray-900 cursor-pointer hover:text-amber-600 transition-colors"
                              onClick={() => handleViewDetails(product)}
                            >
                              {product.name}
                            </p>
                            <p className="text-sm text-gray-500">{product.subcategory}</p>
                            <p 
                              className="text-xs text-gray-400 cursor-pointer hover:text-amber-600 transition-colors"
                              onClick={() => handleViewDetails(product)}
                            >
                              ID: {product.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{product.category}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">₹{product.price.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}>
                          {product.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(product)}
                            data-testid={`edit-product-${product.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteClick(product)}
                            className="text-red-600 hover:text-red-700"
                            data-testid={`delete-product-${product.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add Product Dialog */}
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
              <DialogTitle>{isEditMode ? "Edit Product" : "Add New Product"}</DialogTitle>
              <DialogDescription>
                {isEditMode 
                  ? "Update the product details below. All fields are required."
                  : "Fill in the details to create a new product. All fields are required."
                }
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g., Elegant Silk Kurta"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price (₹) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    placeholder="e.g., 2499"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={handleCategoryChange}>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.name}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subcategory">Subcategory *</Label>
                  <Select
                    value={formData.subcategory}
                    onValueChange={(value) => handleInputChange("subcategory", value)}
                    disabled={!formData.category}
                  >
                    <SelectTrigger id="subcategory">
                      <SelectValue placeholder="Select subcategory" />
                    </SelectTrigger>
                    <SelectContent>
                      {getSelectedCategory()?.subcategories?.map((subcat) => (
                        <SelectItem key={subcat} value={subcat}>
                          {subcat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Describe the product..."
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="material">Material *</Label>
                <Input
                  id="material"
                  value={formData.material}
                  onChange={(e) => handleInputChange("material", e.target.value)}
                  placeholder="e.g., Pure Silk, Cotton"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sizes">Sizes (comma-separated) *</Label>
                  <Input
                    id="sizes"
                    value={formData.sizes}
                    onChange={(e) => handleInputChange("sizes", e.target.value)}
                    placeholder="e.g., S, M, L, XL"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="colors">Colors (comma-separated) *</Label>
                  <Input
                    id="colors"
                    value={formData.colors}
                    onChange={(e) => handleInputChange("colors", e.target.value)}
                    placeholder="e.g., Red, Blue, Green"
                    required
                  />
                </div>
              </div>

              <MultipleImageUpload
                label="Product Images"
                value={formData.images}
                onChange={(value) => handleInputChange("images", value)}
                required
              />

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => handleInputChange("featured", checked)}
                  />
                  <Label htmlFor="featured" className="cursor-pointer">
                    Featured Product
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="inStock"
                    checked={formData.inStock}
                    onCheckedChange={(checked) => handleInputChange("inStock", checked)}
                  />
                  <Label htmlFor="inStock" className="cursor-pointer">
                    In Stock
                  </Label>
                </div>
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
                    : (isEditMode ? "Update Product" : "Create Product")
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
              <AlertDialogTitle>Delete Product</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete <strong>{productToDelete?.name}</strong>? 
                This action cannot be undone and will permanently remove this product from your inventory.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isDeleting ? "Deleting..." : "Delete Product"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Product Details Dialog */}
        <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Product Details</DialogTitle>
              <DialogDescription>
                View comprehensive information about {selectedProduct?.name}
              </DialogDescription>
            </DialogHeader>
            
            {selectedProduct && (
              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="orders">Orders</TabsTrigger>
                  <TabsTrigger value="business">Business</TabsTrigger>
                  <TabsTrigger value="rating">Rating</TabsTrigger>
                </TabsList>

                {/* Product Details Tab */}
                <TabsContent value="details" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Product Information</h3>
                        <div className="space-y-3">
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Product Name</Label>
                            <p className="text-base font-medium">{selectedProduct.name}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Product ID</Label>
                            <p className="text-base font-mono text-sm">{selectedProduct.id}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Price</Label>
                            <p className="text-base font-semibold text-amber-600">₹{selectedProduct.price?.toLocaleString()}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Category</Label>
                            <p className="text-base">{selectedProduct.category}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Subcategory</Label>
                            <p className="text-base">{selectedProduct.subcategory}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Material</Label>
                            <p className="text-base">{selectedProduct.material}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Description</Label>
                        <p className="text-base text-gray-700 mt-2">{selectedProduct.description}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Available Sizes</Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedProduct.sizes?.map((size, idx) => (
                            <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                              {size}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Available Colors</Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedProduct.colors?.map((color, idx) => (
                            <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Checkbox checked={selectedProduct.featured} disabled />
                          <Label>Featured Product</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Checkbox checked={selectedProduct.inStock} disabled />
                          <Label>In Stock</Label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Product Images</Label>
                    <div className="grid grid-cols-3 gap-4 mt-2">
                      {selectedProduct.images?.map((image, idx) => (
                        <img
                          key={idx}
                          src={image}
                          alt={`${selectedProduct.name} - Image ${idx + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Orders Tab */}
                <TabsContent value="orders" className="mt-4">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Order History</h3>
                    {loadingOrders ? (
                      <div className="text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
                      </div>
                    ) : productOrders.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <p>No orders found for this product.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {productOrders.map((order) => {
                          const productItem = order.items?.find(item => 
                            item.productId === selectedProduct.id || item.name === selectedProduct.name
                          );
                          if (!productItem) return null;

                          return (
                            <div key={order.id || order.orderNumber} className="border rounded-lg p-4 hover:bg-gray-50">
                              <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                  <p className="font-semibold">Order #{order.orderNumber || order.id}</p>
                                  <p className="text-sm text-gray-600">Customer: {order.customerName}</p>
                                  <p className="text-sm text-gray-600">Email: {order.email}</p>
                                  <p className="text-sm text-gray-600">Date: {order.orderDate || new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right space-y-1">
                                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    order.status === "Delivered" ? "bg-green-100 text-green-700" :
                                    order.status === "Shipped" ? "bg-blue-100 text-blue-700" :
                                    "bg-yellow-100 text-yellow-700"
                                  }`}>
                                    {order.status}
                                  </span>
                                  <p className="text-sm text-gray-600">Quantity: {productItem.quantity}</p>
                                  <p className="text-sm text-gray-600">Size: {productItem.size || "N/A"}</p>
                                  <p className="text-sm text-gray-600">Color: {productItem.color || "N/A"}</p>
                                  <p className="font-semibold text-amber-600">₹{(productItem.price * productItem.quantity).toLocaleString()}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </TabsContent>

                {/* Business Metrics Tab */}
                <TabsContent value="business" className="mt-4">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Business Metrics</h3>
                    {(() => {
                      const metrics = calculateBusinessMetrics();
                      return (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <Label className="text-sm font-medium text-gray-600">Total Orders</Label>
                            <p className="text-3xl font-bold text-black mt-2">{metrics.totalOrders}</p>
                            <p className="text-xs text-gray-500 mt-1">Orders containing this product</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <Label className="text-sm font-medium text-gray-600">Total Quantity Sold</Label>
                            <p className="text-3xl font-bold text-black mt-2">{metrics.totalQuantity}</p>
                            <p className="text-xs text-gray-500 mt-1">Units sold across all orders</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <Label className="text-sm font-medium text-gray-600">Total Revenue</Label>
                            <p className="text-3xl font-bold text-black mt-2">₹{metrics.totalRevenue.toLocaleString()}</p>
                            <p className="text-xs text-gray-500 mt-1">Revenue generated from this product</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <Label className="text-sm font-medium text-gray-600">Average Order Value</Label>
                            <p className="text-3xl font-bold text-black mt-2">₹{metrics.averageOrderValue.toFixed(2)}</p>
                            <p className="text-xs text-gray-500 mt-1">Average revenue per order</p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </TabsContent>

                {/* Rating Tab */}
                <TabsContent value="rating" className="mt-4">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Product Rating & Reviews</h3>
                    <div className="text-center py-12 bg-gray-50 rounded-lg">
                      <div className="text-6xl font-bold text-amber-600 mb-2">
                        {selectedProduct.rating || "N/A"}
                      </div>
                      <div className="flex justify-center gap-1 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-2xl ${
                              star <= Math.round(selectedProduct.rating || 0)
                                ? "text-amber-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-600">
                        {selectedProduct.reviewCount || 0} {selectedProduct.reviewCount === 1 ? "review" : "reviews"}
                      </p>
                      <p className="text-sm text-gray-500 mt-4">
                        Rating system coming soon. This feature will display customer reviews and ratings.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            )}

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDetailDialogOpen(false)}
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
