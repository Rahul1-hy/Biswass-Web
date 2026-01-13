"use client";

import {
  CreditCard,
  Landmark,
  IndianRupee,
  Wallet,
  BadgeCheck,
} from "lucide-react";

export default function PaymentMethodsLucide() {
  return (
    <section className="bg-white py-6">
      <div className="mx-auto max-w-6xl px-4">

        {/* HEADING */}
        <h3 className="mb-4 text-center text-lg font-semibold text-gray-900">
          Payment Methods
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-4">

          {/* Visa */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <CreditCard className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">Visa</span>
          </div>

          {/* Mastercard */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <CreditCard className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">Mastercard</span>
          </div>

          {/* RuPay */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <IndianRupee className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">RuPay</span>
          </div>

          {/* Cards */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <CreditCard className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">Credit Cards</span>
          </div>

          {/* Net Banking */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <Landmark className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">Net Banking</span>
          </div>

          {/* UPI */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <IndianRupee className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">UPI</span>
          </div>

          {/* Wallet */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <Wallet className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">Wallets</span>
          </div>

          {/* Easy EMI */}
          <div className="h-12 w-28 rounded border border-gray-200 shadow-sm bg-white flex items-center justify-center gap-2">
            <BadgeCheck className="h-5 w-5 text-[#0E38B1]" />
            <span className="text-xs font-medium">Easy EMI</span>
          </div>

        </div>
      </div>
    </section>
  );
}
