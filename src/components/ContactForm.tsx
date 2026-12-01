"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import SuccessMsg from "./SuccessMsg";
import { useToast } from "@/hooks/use-toast";

interface ContactFormData {
  Name: string;
  Email: string;
  Phone: string;
  Address: string;
  Message: string;
  Service: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactForm = () => {
  const { toast } = useToast();
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const submittingRef = useRef(false);
  const [formData, setFormData] = useState<ContactFormData>({
    Name: "",
    Email: "",
    Phone: "",
    Address: "",
    Message: "",
    Service: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      Service: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || isLoading) return;

    const trimmedName = formData.Name.trim();
    const trimmedEmail = formData.Email.trim();
    const trimmedMessage = formData.Message.trim();

    if (!trimmedName || !trimmedEmail) {
      toast({
        title: "Missing Required Fields",
        description: "Please enter your name and email address to continue.",
        variant: "destructive",
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      toast({
        title: "Invalid Email Address",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    if (!trimmedMessage) {
      toast({
        title: "Message Required",
        description: "Please tell me a bit about your project or inquiry.",
        variant: "destructive",
      });
      return;
    }

    submittingRef.current = true;
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Name: trimmedName,
          Email: trimmedEmail,
          Phone: formData.Phone.trim(),
          Address: formData.Address.trim(),
          Message: trimmedMessage,
          Service: formData.Service,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(
          data.error || "Unable to send your message. Please try again."
        );
      }

      const successMessage =
        data.message ||
        "Your message has been sent successfully! I will get back to you soon.";

      setStatus(successMessage);
      setSuccess(true);
      setFormData({
        Name: "",
        Email: "",
        Phone: "",
        Address: "",
        Message: "",
        Service: "",
      });

      toast({
        title: "Message Sent",
        description: successMessage,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your message.";

      toast({
        title: "Failed to Send Message",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-2xl font-bold text-[var(--color-primary)] md:text-4xl">
        Let&apos;s work together
      </h3>
      <p className="text-sm text-[var(--color-muted)] md:text-base">
        Looking for a Full-Stack Web Developer for your next product, ERP
        dashboard, or web application? Send a message and let&apos;s discuss
        your requirements.
      </p>

      {success ? (
        <SuccessMsg status={status} />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              name="Name"
              placeholder="Your name"
              value={formData.Name}
              onChange={handleChange}
            />
            <Input
              name="Email"
              type="email"
              placeholder="Email address"
              value={formData.Email}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              name="Phone"
              placeholder="Phone number"
              value={formData.Phone}
              onChange={handleChange}
            />
            <Input
              name="Address"
              placeholder="Location / Address"
              value={formData.Address}
              onChange={handleChange}
            />
          </div>
          <Textarea
            name="Message"
            placeholder="Tell me about your project..."
            value={formData.Message}
            onChange={handleChange}
            rows={5}
          />

          <Select onValueChange={handleSelectChange}>
            <SelectTrigger className="border-[var(--color-border)] bg-[var(--color-surface)]">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent className="border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]">
              <SelectGroup>
                <SelectLabel className="text-[var(--color-muted)]">
                  Select a service
                </SelectLabel>
                <SelectItem value="fullstack">
                  Full-Stack Web Development
                </SelectItem>
                <SelectItem value="frontend">
                  Frontend Development (React / Next.js)
                </SelectItem>
                <SelectItem value="erp">
                  ERP &amp; Dashboard Systems
                </SelectItem>
                <SelectItem value="api">
                  Authentication &amp; REST API Integration
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full py-6 bg-[var(--color-primary)]/10 text-[var(--color-text)] border border-[var(--color-primary)]/20 hover:bg-[var(--color-primary)]/20 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {isLoading ? "Submitting..." : "Send Message"}
          </Button>
        </div>
      )}
    </form>
  );
};

export default ContactForm;
