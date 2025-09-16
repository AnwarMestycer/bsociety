"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Edit,
  Trash2,
  Coffee,
  Cake,
  Glasses,
  Loader2,
  MapPin,
  Filter,
} from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

interface Category {
  id: string;
  name_en: string;
  name_ar: string;
}

interface Branch {
  id: string;
  name_en: string;
  name_ar: string;
}

interface Product {
  id: string;
  name_en: string;
  name_ar: string;
  description_en?: string;
  description_ar?: string;
  price: number;
  category_id: string;
  branch_id: string;
  image_url?: string;
  is_available: boolean;
  created_at: string;
  categories?: Category;
  branches?: Branch;
  branch_id: string;
}

interface ProductFormData {
  name_en: string;
  name_ar: string;
  description_en: string;
  description_ar: string;
  price: number;
  category_id: string;
  branch_id: string;
  image_url: string;
  is_available: boolean;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ProductFormData>({
    name_en: "",
    name_ar: "",
    description_en: "",
    description_ar: "",
    price: 0,
    category_id: "",
    branch_id: "",
    image_url: "",
    is_available: true,
  });

  const supabase = createClient();

  // Fetch categories, branches, and products on component mount
  useEffect(() => {
    Promise.all([fetchCategories(), fetchBranches(), fetchProducts()]);
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name_en", { ascending: true });

      if (error) {
        console.error("Error fetching categories:", error);
        toast.error("Failed to fetch categories");
      } else {
        setCategories(data || []);
        if (data && data.length > 0 && !formData.category_id) {
          setFormData(prev => ({ ...prev, category_id: data[0].id }));
        }
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to fetch categories");
    }
  };

  const fetchBranches = async () => {
    try {
      const { data, error } = await supabase
        .from("branches")
        .select("*")
        .order("name_en", { ascending: true });

      if (error) {
        console.error("Error fetching branches:", error);
        toast.error("Failed to fetch branches");
      } else {
        setBranches(data || []);
        if (data && data.length > 0 && !formData.branch_id) {
          setFormData(prev => ({ ...prev, branch_id: data[0].id }));
        }
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to fetch branches");
    }
  };

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          categories (
            id,
            name_en,
            name_ar
          ),
          branches (
            id,
            name_en,
            name_ar
          )
        `)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to fetch products");
      } else {
        setProducts(data || []);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name_en: "",
      name_ar: "",
      description_en: "",
      description_ar: "",
      price: 0,
      category_id: categories.length > 0 ? categories[0].id : "",
      branch_id: branches.length > 0 ? branches[0].id : "",
      image_url: "",
      is_available: true,
    });
  };

  const handleFormFieldChange = useCallback(
    (field: keyof ProductFormData, value: any) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleInputChange = useCallback(
    (field: keyof ProductFormData) => {
      return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        handleFormFieldChange(field, e.target.value);
      };
    },
    [handleFormFieldChange]
  );

  const handleAddProduct = async () => {
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("products")
        .insert([
          {
            ...formData,
            created_at: new Date().toISOString(),
          },
        ])
        .select(`
          *,
          categories (
            id,
            name_en,
            name_ar
          ),
          branches (
            id,
            name_en,
            name_ar
          )
        `)
        .single();

      if (error) {
        console.error("Error adding product:", error);
        toast.error("Failed to add product");
      } else {
        setProducts((prev) => [data, ...prev]);
        toast.success("Product added successfully!");
        setIsAddModalOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to add product");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditProduct = async () => {
    if (!selectedProduct) return;

    setIsSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("products")
        .update(formData)
        .eq("id", selectedProduct.id)
        .select(`
          *,
          categories (
            id,
            name_en,
            name_ar
          ),
          branches (
            id,
            name_en,
            name_ar
          )
        `)
        .single();

      if (error) {
        console.error("Error updating product:", error);
        toast.error("Failed to update product");
      } else {
        setProducts((prev) =>
          prev.map((p) => (p.id === selectedProduct.id ? data : p))
        );
        toast.success("Product updated successfully!");
        setIsEditModalOpen(false);
        setSelectedProduct(null);
        resetForm();
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to update product");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!selectedProduct) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", selectedProduct.id);

      if (error) {
        console.error("Error deleting product:", error);
        toast.error("Failed to delete product");
      } else {
        setProducts((prev) => prev.filter((p) => p.id !== selectedProduct.id));
        toast.success("Product deleted successfully!");
        setIsDeleteDialogOpen(false);
        setSelectedProduct(null);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to delete product");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setFormData({
      name_en: product.name_en,
      name_ar: product.name_ar,
      description_en: product.description_en || "",
      description_ar: product.description_ar || "",
      price: product.price,
      category_id: product.category_id,
      branch_id: product.branch_id,
      image_url: product.image_url || "",
      is_available: product.is_available,
    });
    setIsEditModalOpen(true);
  };

  const openDeleteDialog = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName?.toLowerCase()) {
      case "drinks":
        return <Glasses className="h-4 w-4" />;
      case "cakes":
        return <Cake className="h-4 w-4" />;
      case "sandwiches":
        return <Coffee className="h-4 w-4" />;
      default:
        return <Coffee className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (categoryName: string) => {
    switch (categoryName?.toLowerCase()) {
      case "drinks":
        return "bg-blue-100 text-blue-800";
      case "cakes":
        return "bg-pink-100 text-pink-800";
      case "sandwiches":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryName = (product: Product) => {
    return product.categories?.name_en || "Unknown Category";
  };

  const getBranchName = (product: Product) => {
    return product.branches?.name_en || "Unknown Branch";
  };

  // Filter products by selected branch
  const filteredProducts = selectedBranch === "all" 
    ? products 
    : products.filter(product => product.branch_id === selectedBranch);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  function handleCategoryChange(value: string): void {
    setFormData((prev) => ({ ...prev, category_id: value }));
  }

  function handleBranchChange(value: string): void {
    setFormData((prev) => ({ ...prev, branch_id: value }));
  }

  function handleSwitchChange(checked: boolean): void {
    setFormData((prev) => ({ ...prev, is_available: checked }));
  }

  function handleNumberChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const value = parseFloat(e.target.value) || 0;
    setFormData((prev) => ({ ...prev, price: value }));
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Products Management</h1>
          <p className="text-gray-600">Manage your menu items and products</p>
        </div>
        <Button onClick={openAddModal} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      {/* Branch Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Filter className="h-5 w-5 text-gray-500" />
            <Label htmlFor="branch-filter" className="font-medium">
              Filter by Branch:
            </Label>
            <Select value={selectedBranch} onValueChange={setSelectedBranch}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                {branches.map((branch) => (
                  <SelectItem key={branch.id} value={branch.id}>
                    {branch.name_en} / {branch.name_ar}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-sm text-gray-500">
              Showing {filteredProducts.length} of {products.length} products
            </span>
          </div>
        </CardContent>
      </Card>

      {filteredProducts && filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={product.image_url || "/assets/logo-bsociety.png"}
                  alt={product.name_en}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2 flex-col">
                  <Badge className={getCategoryColor(getCategoryName(product))}>
                    {getCategoryIcon(getCategoryName(product))}
                    <span className="ml-1">{getCategoryName(product)}</span>
                  </Badge>
                  <Badge variant="outline" className="bg-white/90">
                    <MapPin className="h-3 w-3 mr-1" />
                    {getBranchName(product)}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{product.name_en}</CardTitle>
                <CardDescription>{product.name_ar}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Price:</span>
                    <span className="font-semibold">EGP {product.price}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge
                      variant={product.is_available ? "default" : "secondary"}
                    >
                      {product.is_available ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Branch:</span>
                    <span className="text-sm font-medium">{getBranchName(product)}</span>
                  </div>
                  {product.description_en && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {product.description_en}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => openEditModal(product)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => openDeleteDialog(product)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <Coffee className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              {selectedBranch === "all" ? "No Products Found" : "No Products in Selected Branch"}
            </h3>
            <p className="text-gray-500 mb-4">
              {selectedBranch === "all" 
                ? "Start by adding your first product to the menu."
                : "No products available for the selected branch. Try selecting a different branch or add products to this branch."
              }
            </p>
            <Button onClick={openAddModal}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Product
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add Product Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>
              Create a new product for your menu.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="add_name_en">Name (English)</Label>
                <Input
                  id="add_name_en"
                  value={formData.name_en}
                  onChange={handleInputChange("name_en")}
                  placeholder="Enter English name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="add_name_ar">Name (Arabic)</Label>
                <Input
                  id="add_name_ar"
                  value={formData.name_ar}
                  onChange={handleInputChange("name_ar")}
                  placeholder="Enter Arabic name"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="add_price">Price (EGP)</Label>
                <Input
                  id="add_price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleNumberChange}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="add_category">Category</Label>
                <Select
                  value={formData.category_id}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name_en} / {category.name_ar}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="add_branch">Branch</Label>
              <Select
                value={formData.branch_id}
                onValueChange={handleBranchChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((branch) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.name_en} / {branch.name_ar}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="add_image_url">Image URL</Label>
              <Input
                id="add_image_url"
                value={formData.image_url}
                onChange={handleInputChange("image_url")}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="add_description_en">Description (English)</Label>
              <Textarea
                id="add_description_en"
                value={formData.description_en}
                onChange={handleInputChange("description_en")}
                placeholder="Enter English description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="add_description_ar">Description (Arabic)</Label>
              <Textarea
                id="add_description_ar"
                value={formData.description_ar}
                onChange={handleInputChange("description_ar")}
                placeholder="Enter Arabic description"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="add_is_available"
                checked={formData.is_available}
                onCheckedChange={handleSwitchChange}
              />
              <Label htmlFor="add_is_available">Available for sale</Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddModalOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddProduct}
              disabled={isSubmitting || !formData.name_en || !formData.name_ar || !formData.category_id || !formData.branch_id}
            >
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Update the product information.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_name_en">Name (English)</Label>
                <Input
                  id="edit_name_en"
                  value={formData.name_en}
                  onChange={handleInputChange("name_en")}
                  placeholder="Enter English name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_name_ar">Name (Arabic)</Label>
                <Input
                  id="edit_name_ar"
                  value={formData.name_ar}
                  onChange={handleInputChange("name_ar")}
                  placeholder="Enter Arabic name"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit_price">Price (EGP)</Label>
                <Input
                  id="edit_price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleNumberChange}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_category">Category</Label>
                <Select
                  value={formData.category_id}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name_en} / {category.name_ar}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_branch">Branch</Label>
              <Select
                value={formData.branch_id}
                onValueChange={handleBranchChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((branch) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.name_en} / {branch.name_ar}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_image_url">Image URL</Label>
              <Input
                id="edit_image_url"
                value={formData.image_url}
                onChange={handleInputChange("image_url")}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_description_en">Description (English)</Label>
              <Textarea
                id="edit_description_en"
                value={formData.description_en}
                onChange={handleInputChange("description_en")}
                placeholder="Enter English description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit_description_ar">Description (Arabic)</Label>
              <Textarea
                id="edit_description_ar"
                value={formData.description_ar}
                onChange={handleInputChange("description_ar")}
                placeholder="Enter Arabic description"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="edit_is_available"
                checked={formData.is_available}
                onCheckedChange={handleSwitchChange}
              />
              <Label htmlFor="edit_is_available">Available for sale</Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditModalOpen(false);
                setSelectedProduct(null);
                resetForm();
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleEditProduct}
              disabled={isSubmitting || !formData.name_en || !formData.name_ar || !formData.category_id || !formData.branch_id}
            >
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Update Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              product "{selectedProduct?.name_en}" from your menu.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setSelectedProduct(null);
              }}
              disabled={isSubmitting}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProduct}
              className="bg-red-600 hover:bg-red-700"
              disabled={isSubmitting}
            >
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Delete Product
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}