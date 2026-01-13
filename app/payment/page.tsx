"use client";

import { useState } from "react";


export default function PayPage() {
  const [accept, setAccept] = useState(false);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-indigo-50 to-purple-50">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden">

 

        {/* RIGHT PANEL – FORM */}
        <div className="p-10">
          <h3 className="text-xl font-semibold mb-6 text-center font-bold text-2xl text-primary">Make Payment</h3>

          <div className="space-y-4">

            <div>
              <label className="font-medium">Amount in INR *</label>
              <input className="w-full border rounded-md p-2" placeholder="Enter Amount in INR" />
            </div>

             <div>
              <label className="font-medium">Invoice Number *</label>
              <input className="w-full border rounded-md p-2" placeholder="Enter Your Invoice Number" />
            </div>

            <div>
              <label className="font-medium">Payer Name *</label>
              <input className="w-full border rounded-md p-2" placeholder="Enter Payer Name" />
            </div>
             <div>
              <label className="font-medium">Company Name </label>
              <input className="w-full border rounded-md p-2" placeholder="Enter Your Company Name" />
            </div>
            <div>
              <label className="font-medium">Email *</label>
              <input type="email" className="w-full border rounded-md p-2" placeholder="Enter Your Email" />
            </div>

            <div>
              <label className="font-medium">Phone Number *</label>
              <input className="w-full border rounded-md p-2" placeholder="Enter Your Phone Number" />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                onChange={(e) => setAccept(e.target.checked)}
              />
              <span>
                I accept <u>Terms & Conditions</u> & <u>Privacy Policy</u>
              </span>
            </div>

            <button
              disabled={!accept}
              onClick={() => window.location.href = "/success"}
              className="w-full bg-primary disabled:opacity-50 text-white py-3 rounded-md font-semibold hover:bg-blue-800 transition"
            >
              Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
