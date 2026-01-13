"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AddressPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    localStorage.setItem("checkout-address", JSON.stringify(form));
    router.push("/checkout/payment");
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Delivery Address</h1>

      <Input name="name" placeholder="Full Name" onChange={handleChange} />
      <Input name="phone" placeholder="Phone" onChange={handleChange} />
      <Input name="address" placeholder="Address" onChange={handleChange} />
      <Input name="city" placeholder="City" onChange={handleChange} />
      <Input name="pincode" placeholder="Pincode" onChange={handleChange} />

      <Button onClick={handleSubmit} className="w-full">
        Continue to Payment
      </Button>
    </div>
  );
}
