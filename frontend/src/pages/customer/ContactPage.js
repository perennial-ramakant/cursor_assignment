import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const response = await mockApi.submitContact(formData);
      if (response.success) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error(response.message || "Failed to send message");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">

      {/* Header */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6" data-testid="contact-title">
            Get in <span className="text-black">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-none p-6 border border-gray-200">
              <div className="bg-white rounded-full p-3 inline-block mb-4">
                <Mail className="h-6 w-6 text-black" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">support@navyaclothingo.com</p>
              <p className="text-gray-600">info@navyaclothingo.com</p>
            </div>

            <div className="bg-gray-50 rounded-none p-6 border border-gray-200">
              <div className="bg-white rounded-full p-3 inline-block mb-4">
                <Phone className="h-6 w-6 text-black" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">+91 9876543210</p>
              <p className="text-gray-600">Mon-Sat: 9AM - 7PM</p>
            </div>

            <div className="bg-gray-50 rounded-none p-6 border border-gray-200">
              <div className="bg-white rounded-full p-3 inline-block mb-4">
                <MapPin className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">
                123 Fashion Street<br />
                MG Road, Bangalore<br />
                Karnataka 560001, India
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg" data-testid="contact-form">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-gray-700">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="mt-2 h-12 rounded-xl"
                      data-testid="name-input"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-700">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="mt-2 h-12 rounded-xl"
                      data-testid="email-input"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone" className="text-gray-700">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9876543210"
                    className="mt-2 h-12 rounded-xl"
                    data-testid="phone-input"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-gray-700">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="mt-2 rounded-xl resize-none"
                    data-testid="message-input"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-black hover:bg-gray-800 text-white h-14 text-lg rounded-none transition-all"
                  disabled={loading}
                  data-testid="submit-button"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
      </div>
    </AppLayout>
  );
};

export default ContactPage;
