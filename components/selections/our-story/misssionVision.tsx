import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function AboutMission() {
  return (
    <section className="py-14 sm:py-20">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

    <h2 className="text-center text-3xl md:text-4xl font-bold text-primary mb-10 sm:mb-14">
      Mission & Vision
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">

      <Card className="h-full p-8 text-center shadow-md border-2 flex flex-col justify-center rounded-2xl ring-4 ring-[#0E38B1]/90">
        <CardTitle className="text-2xl md:text-3xl font-bold text-primary mb-4">
          Our Mission
        </CardTitle>
        <CardDescription className="text-base md:text-lg leading-relaxed text-muted-foreground">
          To create reliable, intelligent and user-focused technology
          solutions that bring businesses closer to their goals with
          simplicity and efficiency.
        </CardDescription>
      </Card>

      <Card className="h-full p-8 text-center shadow-md border-2 flex flex-col justify-center rounded-2xl ring-4 ring-[#0E38B1]/90">
        <CardTitle className="text-2xl md:text-3xl font-bold text-primary mb-4">
          Our Vision
        </CardTitle>
        <CardDescription className="text-base md:text-lg leading-relaxed text-muted-foreground">
          To become one of the most trusted technology partners globally,
          known for innovation, transparency and impact-driven results.
        </CardDescription>
      </Card>

    </div>
  </div>
</section>

  );
}
