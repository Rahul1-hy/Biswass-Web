import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

export default function EarningsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto w-full px-4">

        {/* SECTION TITLE */}
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Investor Information
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900">
            Quarterly & Annual Earnings Reports
          </h2>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Q1 */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Q1 – 2025</CardTitle>
            </CardHeader>

            <CardContent>
              {/*
              Earnings Release
              Earnings Slides
              Webcast & Transcript
              Filing: 10-Q
              PDF / HTML buttons
              */}
            </CardContent>
          </Card>

          {/* Q2 */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Q2 – 2025</CardTitle>
            </CardHeader>

            <CardContent>
              {/*
              Earnings Release
              Earnings Slides
              Webcast & Transcript
              Filing: 10-Q
              PDF / HTML buttons
              */}
            </CardContent>
          </Card>

          {/* Q3 */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Q3 – 2025</CardTitle>
            </CardHeader>

            <CardContent>
              {/*
              Earnings Release
              Earnings Slides
              Webcast & Transcript
              Filing: 10-Q
              PDF / HTML buttons
              */}
            </CardContent>
          </Card>

          {/* Q4 */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Q4 & Financial Year – 2025</CardTitle>
            </CardHeader>

            <CardContent>
              {/*
              Earnings Release
              Earnings Slides
              Annual Report
              Filing: 10-K
              PDF / HTML buttons
              */}
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}