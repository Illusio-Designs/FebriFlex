"use client";

import { useState } from "react";
import { FiCheckCircle, FiSend } from "react-icons/fi";
import { Input, Textarea, Select } from "./Field";
import PhoneInput, { dialFor } from "./PhoneInput";
import Button from "./Button";
import { ENQUIRY_PRODUCTS } from "@/config/site";
import { submitEnquiry } from "@/services/api";

const empty = { name: "", email: "", phone: "", country: "in", product: "", message: "" };

export default function EnquiryForm({ defaultProduct = "", tone = "light" }) {
  const [form, setForm] = useState({ ...empty, product: defaultProduct });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const setVal = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.phone.trim() && !form.email.trim())
      e.phone = "Enter a phone or email so we can reach you";
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (form.phone && !/^[+\d][\d\s-]{7,}$/.test(form.phone))
      e.phone = "Enter a valid phone number";
    if (!form.product) e.product = "Select a product";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const phoneFull = form.phone.trim()
        ? `${dialFor(form.country)} ${form.phone.trim()}`
        : "";
      await submitEnquiry({ ...form, phone: phoneFull });
      setStatus("success");
      setForm({ ...empty, product: defaultProduct });
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-eco-300 bg-eco-100/60 p-10 text-center">
        <FiCheckCircle className="h-14 w-14 text-eco-600" />
        <h3 className="mt-4 text-xl font-bold text-ink">Enquiry sent!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thank you — our team will get back to you shortly. For an urgent
          response, message us on WhatsApp.
        </p>
        <Button variant="outline" size="sm" className="mt-5" onClick={() => setStatus("idle")}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="name" label="Full name" placeholder="Your name" required value={form.name} onChange={set("name")} error={errors.name} />
        <PhoneInput
          id="phone"
          label="Phone"
          country={form.country}
          number={form.phone}
          onCountryChange={setVal("country")}
          onNumberChange={setVal("phone")}
          error={errors.phone}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="email" label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} error={errors.email} />
        <Select id="product" label="Product of interest" required value={form.product} onChange={set("product")} error={errors.product}>
          <option value="">Select a product…</option>
          {ENQUIRY_PRODUCTS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </Select>
      </div>
      <Textarea id="message" label="Message" placeholder="Tell us quantity, grade, delivery location…" rows={4} value={form.message} onChange={set("message")} />

      {status === "error" && (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          Something went wrong sending your enquiry. Please try again or contact us on WhatsApp.
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={status === "loading"} className="mt-1">
        {status === "loading" ? "Sending…" : (<>Send Enquiry <FiSend className="h-4 w-4" /></>)}
      </Button>
      <p className="text-center text-xs text-muted">
        We respect your privacy and never share your details.
      </p>
    </form>
  );
}
