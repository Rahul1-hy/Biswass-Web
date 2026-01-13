"use client";
import { TriangleAlert } from 'lucide-react';

export default function WarningBanner() {
    return (
        // Is div ka background rang image jaisa bright yellow hai
        <div className="bg-[#FFD700] text-black text-sm font-bold py-2 pt-7 pb-6 text-center flex items-center justify-center gap-3">
            
            {/* Icon styling: Black border aur Yellow fill (⚠️ emoji jaisa) */}
            <TriangleAlert 
                className="h-10 w-10 text-black" 
                fill="#FFD700" 
                strokeWidth={2.5} 
            />

            {/* Image ka text yahan hai */}
            <span >
                Note: BISWASS does not charge any fees for hiring. Beware of fraud attempts requesting money.
            </span>
        </div>
    );
}
