"use client";

import { useState } from "react";
import { ChevronDown, FileCheck, PlayCircle } from "lucide-react";
import CTASection from "@/components/landing/CtaSection";
import { useSubmitContactFormMutation } from "@/redux/features/api/contact/contactApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ContactFormPayload } from "@/types/contact/contactTypes";

const ContactUs = () => {
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();
  const [submitContactForm] = useSubmitContactFormMutation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: wire up submission
    const formData = new FormData(e.currentTarget);
    const payload: ContactFormPayload = {
      name: formData.get("firstName") + " " + formData.get("lastName") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      phone: formData.get("phone") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };
    try {
      const response = await submitContactForm(payload).unwrap();
      toast.success(response.message);
      router.push("/");
    } catch (error: any) {
      toast.error(error.data?.message || "Something went wrong");
    }
  };

  return (
    <section className="py-28 px-6 bg-[#fdfdff]">
      <div className="max-w-300 mx-auto flex flex-col lg:flex-row items-start gap-16">
        {/* Left: Form */}
        <div className="w-full lg:w-1/2 max-w-135 flex flex-col gap-2 md:pl-0">
          <h1 className="font-sora font-bold text-[32px] md:text-[38px] leading-tight text-gray-900">
            Get in touch
          </h1>
          <p className="text-sm font-inter text-gray-500 leading-5 mb-6">
            Our friendly team would love to hear from you.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* First / Last name */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium font-inter text-gray-700">
                  First name
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium font-inter text-gray-700">
                  Last name
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Company Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-inter text-gray-700">
                Company Name
              </label>
              <input
                type="text"
                name="company"
                placeholder="you@company.com"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-inter text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Phone number */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-inter text-gray-700">
                Phone number
              </label>
              <div className="flex items-center rounded-lg border border-gray-200 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <button
                  type="button"
                  className="flex items-center gap-1 px-3.5 py-2.5 text-sm font-inter text-gray-700 border-r border-gray-200 shrink-0"
                >
                  US
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none rounded-r-lg"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-inter text-gray-700">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                placeholder="you@company.com"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-inter text-gray-700">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-inter text-gray-900 placeholder:text-gray-400 outline-none resize-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Privacy checkbox */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm font-inter text-gray-600">
                You agree to our friendly privacy policy.
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-primary hover:opacity-90 text-white font-semibold font-inter text-sm py-3 rounded-full transition-all"
            >
              Send message
            </button>
          </form>
        </div>

        {/* Right: Illustration */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end py-12">
          <div className="w-full max-w-115 rounded-md  overflow-hidden">
            <img
              src="/landing/contact.png"
              alt="Contact our team"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto">
        <CTASection
          title="Ready to grow your authority?"
          description="Join the new era of SEO outreach. Buy credits, create your first task, and experience backlink building without the friction."
          primaryAction={{
            label: "CREATE YOUR FIRST TASK",
            href: "/dashboard",
            icon: <FileCheck className="w-6 h-6" />,
          }}
          secondaryAction={{
            label: "HOW IT WORKS",
            href: "/how-it-works",
            icon: <PlayCircle className="w-6 h-6" />,
          }}
        />
      </div>
    </section>
  );
};

export default ContactUs;