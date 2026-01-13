"use client"
import { Card, CardContent } from "@/components/ui/card"

export default function MapCard() {
  return (
    <Card className="overflow-hidden rounded-xl border-none shadow-sm">
      <CardContent className="p-0">
        <iframe
          title="Office Location Map"
          src="https://www.google.com/maps?q=28.64694008089704,77.28067302580155&output=embed"
          className="w-full h-[450px] block"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </CardContent>
    </Card>
  )
}
