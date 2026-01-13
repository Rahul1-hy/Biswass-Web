"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin } from "lucide-react"

export default function CompanyInformation() {
  return (
    <section className="space-y-2">
      
      {/* HEADER */}
      <div>
        <h2 className="text-4xl font-bold mb-2">Connect with BISWASS</h2>
        <p className="text-sm text-muted-foreground">
          Copany Name: BISWASS IT SERVICES PRIVATE LIMITED
        </p>
        <p className="text-sm text-muted-foreground">
          Brand Name: BISWASS
        </p>
        <p className="text-sm text-muted-foreground">
          CIN: U62013DL2025PTC444236
        </p>
        <p className="text-sm text-muted-foreground">
          GST No: 07AANCB3369D1ZM
        </p>
      </div>

      {/* CONTACT */}
      <Card>
        <CardContent className="flex items-center gap-2 p-0 px-6">
          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10">
            <Phone className="text-primary" />
          </div>
          <div>
            <p className="font-bold">Contact Us</p>
            <p className="text-sm text-muted-foreground">
              (+91) 96259-01270
            </p>
          </div>
        </CardContent>
      </Card>

      {/* EMAIL */}
      <Card>
        <CardContent className="flex items-center gap-4 p-0 px-6">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-primary/10">
            <Mail className="text-primary" />
          </div>
          <div>
            <p className="font-semibold">Reach Out by Email</p>
            <p className="text-sm text-muted-foreground">
              info@biswass.com
            </p>
          </div>
        </CardContent>
      </Card>

      {/* ADDRESS */}
      <Card>
        <CardContent className="flex items-start gap-4 p-0 px-6">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-primary/10">
            <MapPin className="text-primary" />
          </div>
          <div>
            <p className="font-semibold mb-1">Regd. Office</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Prop No-332, Basement Floor, Gali No-6,<br />
              Mohan Park, West Guru Angad Nagar,<br />
              Laxmi Nagar, Opp Radhu Palace,<br />
              East Delhi - 110092, India
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
