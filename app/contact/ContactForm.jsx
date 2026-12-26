"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { toast } from "@/hooks/use-toast";

const INITIAL_FORM = { name: "", mobile: "", subject: "", email: "", message: "" };
// Visual / focus order of the fields in the form.
const FIELD_ORDER = ["name", "email", "mobile", "subject", "message"];

function validateField(field, value) {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      return trimmed.length >= 2 ? "" : "Please enter your name (at least 2 characters).";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
        ? ""
        : "Please enter a valid email address.";
    case "mobile": {
      // Accept Indian numbers written flexibly: optional +91 / 91 / 0 prefix,
      // spaces or dashes anywhere; the core number must be 10 digits.
      const digits = trimmed.replace(/[^\d]/g, "");
      const core =
        digits.length === 12 && digits.startsWith("91")
          ? digits.slice(2)
          : digits.length === 11 && digits.startsWith("0")
            ? digits.slice(1)
            : digits;
      return /^\d{10}$/.test(core)
        ? ""
        : "Please enter a valid 10-digit mobile number.";
    }
    case "subject":
      return trimmed.length >= 2 ? "" : "Please add a subject.";
    case "message":
      return trimmed.length >= 10
        ? ""
        : "Please write a little more (at least 10 characters).";
    default:
      return "";
  }
}

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: "success" | "error", message }
  const [loading, setLoading] = useState(false);
  const fieldRefs = useRef({});
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleChange = (field) => (e) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear (or refresh) this field's error as the user fixes it.
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      const message = validateField(field, value);
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
    if (status) setStatus(null);
  };

  const handleBlur = (field) => () => {
    // Don't scold an untouched empty field just for tabbing through it.
    if (!formData[field].trim() && !errors[field]) return;
    const message = validateField(field, formData[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setStatus(null);

      const nextErrors = {};
      for (const field of FIELD_ORDER) {
        const message = validateField(field, formData[field]);
        if (message) nextErrors[field] = message;
      }
      setErrors(nextErrors);
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus();
        return;
      }

      if (!executeRecaptcha) {
        const message = "reCAPTCHA is not available right now. Please try again later.";
        setStatus({ type: "error", message });
        toast({ title: "Error", description: message, variant: "destructive" });
        return;
      }

      setLoading(true);
      try {
        const recaptchaToken = await executeRecaptcha("contact_form");
        const response = await fetch("/api/client/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, recaptchaToken }),
        });

        if (!response.ok) throw new Error("Failed to send email");

        setStatus({
          type: "success",
          message: "Your message has been sent successfully. I will get back to you soon.",
        });
        toast({
          title: "Success!",
          description: "Your message has been sent successfully.",
          variant: "default",
        });
        setFormData(INITIAL_FORM);
        setErrors({});
      } catch (error) {
        console.error("Error:", error);
        const message =
          "Failed to send your message. Please try again, or email me directly.";
        setStatus({ type: "error", message });
        toast({ title: "Error", description: message, variant: "destructive" });
      } finally {
        setLoading(false);
      }
    },
    [executeRecaptcha, formData]
  );

  const fieldProps = (field) => ({
    id: field,
    name: field,
    ref: (el) => {
      fieldRefs.current[field] = el;
    },
    value: formData[field],
    onChange: handleChange(field),
    onBlur: handleBlur(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: errors[field]
      ? "border-red-500 focus-visible:ring-red-500 dark:border-red-500"
      : undefined,
  });

  const renderError = (field) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" className="text-sm text-red-600 dark:text-red-400">
        {errors[field]}
      </p>
    ) : null;

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="text-4xl font-bold mb-8">Get in Touch</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="flex items-center gap-4 p-6 bg-card rounded-lg border">
            <Mail className="w-8 h-8 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="font-semibold">Email</h3>
              <a href="mailto:themancode7@gmail.com" className="break-all text-muted-foreground hover:text-foreground">
                themancode7@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-card rounded-lg border">
            <Phone className="w-8 h-8 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="font-semibold">Phone</h3>
              <a href="tel:+919919408817" className="text-muted-foreground hover:text-foreground">
                +91 9919-408817
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input {...fieldProps("name")} type="text" autoComplete="name" placeholder="Your name" />
              {renderError("name")}
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input {...fieldProps("email")} type="email" autoComplete="email" placeholder="you@example.com" />
              {renderError("email")}
            </div>
            <div className="space-y-2">
              <label htmlFor="mobile" className="text-sm font-medium">
                Mobile
              </label>
              <Input
                {...fieldProps("mobile")}
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+91 98765 43210"
              />
              {renderError("mobile")}
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium">
                Subject
              </label>
              <Input {...fieldProps("subject")} type="text" autoComplete="off" placeholder="What is this about?" />
              {renderError("subject")}
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <Textarea {...fieldProps("message")} rows={6} placeholder="Tell me about your project or question..." />
            {renderError("message")}
          </div>

          {status && (
            <div
              role={status.type === "error" ? "alert" : "status"}
              className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "border-red-500/40 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <p>{status.message}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
