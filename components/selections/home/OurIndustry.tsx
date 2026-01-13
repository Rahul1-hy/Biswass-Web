import {
  Landmark,
  Truck,
  HeartPulse,
} from "lucide-react";
import Link from "next/link";

export default function OurIndustry(){
    return(
  <section className="py-20 relative overflow-hidden ">
  <div className="mx-auto max-w-7xl px-6 grid gap-14 lg:grid-cols-2 items-start">

    {/* LEFT CONTENT */}
    <div>
      <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-primary">
        Our Industry Expertise
      </span>

      <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-tight text-gray-900">
        Delivering industry-focused IT solutions that boost efficiency,
        strengthen operations, and support sustainable business growth.
      </h2>

      <p className="mt-4 text-gray-600 max-w-xl">
        We deliver flexible, industry-ready IT solutions designed to solve
        unique challenges and drive measurable business growth.
      </p>

      {/* LIST */}
      <div className="mt-8 space-y-6">

        {/* Banking */}
        <div className="flex gap-4">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <Landmark size={20} />
          </div>
          <div>
            <h4 className="font-semibold">Banking & Financial Services</h4>
            <p className="text-sm text-gray-600">
              Delivering secure, compliant, and AI-powered IT infrastructure.
            </p>
          </div>
        </div>

        {/* Travel */}
        <div className="flex gap-4">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <Truck size={20} />
          </div>
          <div>
            <h4 className="font-semibold">Travel & Logistics</h4>
            <p className="text-sm text-gray-600">
              AI-driven, secure, and efficient IT solutions.
            </p>
          </div>
        </div>

        {/* Healthcare */}
        <div className="flex gap-4">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <HeartPulse size={20} />
          </div>
          <div>
            <h4 className="font-semibold">Healthcare & Life Sciences</h4>
            <p className="text-sm text-gray-600">
              Secure IT systems for enhanced patient care.
            </p>
          </div>
        </div>

      </div>
        <Link href="/industries">
        <button className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-blue-700">
        Industries we serve →
      </button>
        </Link>
      
    </div>

    {/* RIGHT IMAGES */}
   <div className="grid grid-cols-2 gap-6 items-center"> 
  {/* LEFT COLUMN: Stacked vertically */}
  <div className="flex flex-col gap-6">
    <img 
      src="/img/home/work-img1.png" 
      className="rounded-xl w-full h-auto object-contain" 
    />
    <img 
      src="/img/home/work-img3.png" 
      className="rounded-xl w-full h-auto object-contain" 
    />
  </div>

  {/* RIGHT COLUMN: Centered vertically */}
  <div className="flex items-center justify-center">
    <img 
      src="/img/home/work-img2.png" 
      className="rounded-xl w-full h-auto object-contain" 
    />
  </div>
</div>



  </div>
</section>


    )
}