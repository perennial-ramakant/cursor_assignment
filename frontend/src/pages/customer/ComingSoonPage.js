import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, Mail, ArrowLeft } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const ComingSoonPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 30,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);
    try {
      const response = await mockApi.subscribeNewsletter(email);
      if (response.success) {
        toast.success("Successfully subscribed! We'll notify you when we launch.");
        setEmail("");
      } else {
        toast.error(response.message || "Failed to subscribe");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-white flex items-center justify-center p-4" data-testid="coming-soon-page">
      <div className="max-w-4xl w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <Link to="/">
            <h1 className="text-5xl sm:text-6xl font-bold text-black">
              Navya Clothingo
            </h1>
          </Link>
        </div>

        {/* Main Content */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-12 mb-8">
          <div className="mb-8">
            <Clock className="h-20 w-20 text-amber-600 mx-auto mb-6" />
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Something Amazing is Coming Soon!
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're working on new exciting collections that will redefine your style. Be the first to know when we launch!
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto mb-12" data-testid="countdown-timer">
            <div className="bg-black rounded-2xl p-6 text-white">
              <p className="text-4xl font-bold mb-2" data-testid="days-count">{timeLeft.days}</p>
              <p className="text-sm uppercase tracking-wide">Days</p>
            </div>
            <div className="bg-black rounded-2xl p-6 text-white">
              <p className="text-4xl font-bold mb-2" data-testid="hours-count">{timeLeft.hours}</p>
              <p className="text-sm uppercase tracking-wide">Hours</p>
            </div>
            <div className="bg-black rounded-2xl p-6 text-white">
              <p className="text-4xl font-bold mb-2" data-testid="minutes-count">{timeLeft.minutes}</p>
              <p className="text-sm uppercase tracking-wide">Minutes</p>
            </div>
            <div className="bg-black rounded-2xl p-6 text-white">
              <p className="text-4xl font-bold mb-2" data-testid="seconds-count">{timeLeft.seconds}</p>
              <p className="text-sm uppercase tracking-wide">Seconds</p>
            </div>
          </div>

          {/* Email Subscription */}
          <div className="max-w-md mx-auto">
            <p className="text-lg font-medium text-gray-900 mb-4">Get notified when we launch</p>
            <form onSubmit={handleSubscribe} className="flex gap-3" data-testid="subscribe-form">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-14 rounded-xl"
                  data-testid="email-input"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="bg-black hover:bg-gray-800 text-white px-8 h-14 rounded-none transition-all"
                data-testid="notify-button"
              >
                {loading ? "Subscribing..." : "Notify Me"}
              </Button>
            </form>
          </div>
        </div>

        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center text-gray-700 hover:text-gray-900 font-medium transition-colors"
          data-testid="back-to-home"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back to Home
        </Link>
      </div>
      </div>
    </AppLayout>
  );
};

export default ComingSoonPage;
