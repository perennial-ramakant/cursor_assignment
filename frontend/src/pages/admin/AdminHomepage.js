import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/admin/ImageUpload";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const AdminHomepage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    hero_image: "",
    hero_title_line1: "",
    hero_title_line2: "",
    hero_subtitle: "",
    hero_badge_text: "",
    statistic_number: "",
    statistic_label: "",
  });

  useEffect(() => {
    const adminToken = localStorage.getItem("admin-token");
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }
    loadHomepageSettings();
  }, [navigate]);

  const loadHomepageSettings = async () => {
    try {
      setLoading(true);
      const response = await mockApi.getHomepageSettings();
      if (response.success && response.data) {
        setFormData({
          hero_image: response.data.hero_image || "",
          hero_title_line1: response.data.hero_title_line1 || "",
          hero_title_line2: response.data.hero_title_line2 || "",
          hero_subtitle: response.data.hero_subtitle || "",
          hero_badge_text: response.data.hero_badge_text || "",
          statistic_number: response.data.statistic_number || "",
          statistic_label: response.data.statistic_label || "",
        });
      }
    } catch (error) {
      console.error("Error loading homepage settings:", error);
      toast.error("Failed to load homepage settings");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    // All fields are optional - user can update any single field or multiple fields
    // No validation needed since partial updates are allowed
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Only send fields that have values (non-empty)
      const updateData = {};
      if (formData.hero_image?.trim()) updateData.hero_image = formData.hero_image.trim();
      if (formData.hero_title_line1?.trim()) updateData.hero_title_line1 = formData.hero_title_line1.trim();
      if (formData.hero_title_line2?.trim()) updateData.hero_title_line2 = formData.hero_title_line2.trim();
      if (formData.hero_subtitle?.trim()) updateData.hero_subtitle = formData.hero_subtitle.trim();
      if (formData.hero_badge_text?.trim()) updateData.hero_badge_text = formData.hero_badge_text.trim();
      if (formData.statistic_number?.trim()) updateData.statistic_number = formData.statistic_number.trim();
      if (formData.statistic_label?.trim()) updateData.statistic_label = formData.statistic_label.trim();

      // Check if at least one field is being updated
      if (Object.keys(updateData).length === 0) {
        toast.error("Please fill at least one field to update");
        setIsSubmitting(false);
        return;
      }

      const response = await mockApi.updateHomepageSettings(updateData);
      if (response.success) {
        toast.success("Homepage settings updated successfully!");
        loadHomepageSettings();
      } else {
        toast.error(response.message || "Failed to update homepage settings");
      }
    } catch (error) {
      console.error("Error updating homepage settings:", error);
      toast.error("Failed to update homepage settings. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6" data-testid="admin-homepage">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Main Page Settings</h1>
          <p className="text-gray-600">Manage the content displayed on your homepage hero section. You can update any single field or multiple fields - other fields will remain unchanged.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-none border border-gray-200 shadow-sm p-8">
          <div className="space-y-6">
            {/* Hero Image */}
            <ImageUpload
              label="Hero Image"
              value={formData.hero_image}
              onChange={(value) => handleInputChange("hero_image", value)}
            />

            {/* Hero Badge Text */}
            <div className="space-y-2">
              <Label htmlFor="hero_badge_text">Hero Badge Text</Label>
              <Input
                id="hero_badge_text"
                value={formData.hero_badge_text}
                onChange={(e) => handleInputChange("hero_badge_text", e.target.value)}
                placeholder="e.g., New Collection 2026"
              />
              <p className="text-xs text-gray-500">
                The text displayed in the badge above the hero title (leave empty to keep current value)
              </p>
            </div>

            {/* Hero Title Line 1 */}
            <div className="space-y-2">
              <Label htmlFor="hero_title_line1">Hero Title - Line 1</Label>
              <Input
                id="hero_title_line1"
                value={formData.hero_title_line1}
                onChange={(e) => handleInputChange("hero_title_line1", e.target.value)}
                placeholder="e.g., Where Comfort"
              />
              <p className="text-xs text-gray-500">
                First line of the main heading (leave empty to keep current value)
              </p>
            </div>

            {/* Hero Title Line 2 */}
            <div className="space-y-2">
              <Label htmlFor="hero_title_line2">Hero Title - Line 2</Label>
              <Input
                id="hero_title_line2"
                value={formData.hero_title_line2}
                onChange={(e) => handleInputChange("hero_title_line2", e.target.value)}
                placeholder="e.g., Meets Confidence"
              />
              <p className="text-xs text-gray-500">
                Second line of the main heading (leave empty to keep current value)
              </p>
            </div>

            {/* Hero Subtitle */}
            <div className="space-y-2">
              <Label htmlFor="hero_subtitle">Hero Subtitle</Label>
              <Textarea
                id="hero_subtitle"
                value={formData.hero_subtitle}
                onChange={(e) => handleInputChange("hero_subtitle", e.target.value)}
                placeholder="Enter the subtitle text"
                rows={3}
              />
              <p className="text-xs text-gray-500">
                Descriptive text displayed below the hero title (leave empty to keep current value)
              </p>
            </div>

            {/* Statistic Number */}
            <div className="space-y-2">
              <Label htmlFor="statistic_number">Statistic Number</Label>
              <Input
                id="statistic_number"
                value={formData.statistic_number}
                onChange={(e) => handleInputChange("statistic_number", e.target.value)}
                placeholder="e.g., 500+"
              />
              <p className="text-xs text-gray-500">
                The number displayed in the statistic badge (can include symbols like +). Leave empty to keep current value.
              </p>
            </div>

            {/* Statistic Label */}
            <div className="space-y-2">
              <Label htmlFor="statistic_label">Statistic Label</Label>
              <Input
                id="statistic_label"
                value={formData.statistic_label}
                onChange={(e) => handleInputChange("statistic_label", e.target.value)}
                placeholder="e.g., Premium Designs"
              />
              <p className="text-xs text-gray-500">
                The label text displayed below the statistic number (leave empty to keep current value)
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-end">
            <Button
              type="submit"
              className="bg-black hover:bg-gray-800 text-white px-8"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminHomepage;

