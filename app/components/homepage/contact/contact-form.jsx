"use client";
// @flow strict
import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });


  const handleChange = (e) => {
  const { name, value } = e.target;

  setUserInput((prev) => ({
    ...prev,
    [name]: value,
  }));

  if (name === "email") {
    setError((prev) => ({
      ...prev,
      email: !isValidEmail(value),
    }));
  }
};


  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    };

    try {
      setIsLoading(true);
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/contact`,
        userInput
      );

      toast.success("Message sent successfully!");
      setUserInput({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setIsLoading(false);
    };
  };

  return (
    <section id="contact" className="relative py-12 lg:py-24">
  <div className="max-w-3xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-white mb-8">
      Contact <span className="text-pink-500">Me</span>
    </h2>
    
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] p-6 lg:p-8">
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
        Contact with me
      </p>
      
      <form onSubmit={handleSendMail} className="space-y-6">
        {/* Name / Company */}
        <div>
          <label htmlFor="name" className="block text-white mb-2">Name or Company Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={userInput.name}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0d1224] border border-[#1b2c68a0] rounded-lg text-white focus:outline-none focus:border-pink-500 transition-colors"
            placeholder="Your Name or Company"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-white mb-2">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={userInput.email}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0d1224] border border-[#1b2c68a0] rounded-lg text-white focus:outline-none focus:border-pink-500 transition-colors"
            placeholder="your.email@example.com"
          />
          {error.email && (
            <p className="text-red-500 text-sm mt-2">Please enter a valid email</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-white mb-2">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={userInput.message}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0d1224] border border-[#1b2c68a0] rounded-lg text-white focus:outline-none focus:border-pink-500 transition-colors resize-none"
            placeholder="Your message..."
          ></textarea>
        </div>

        {/* General error */}
        {error.required && (
          <p className="text-red-500 text-sm">All fields are required</p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-violet-600 py-3 rounded-lg text-white font-semibold uppercase tracking-wider transition-all duration-300 hover:from-violet-600 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Sending...' : 'Send Message'}
          <TbMailForward size={20} />
        </button>
      </form>
    </div>
  </div>
</section>
  );
}

export default ContactForm;