import LeaderCard from "./LeaderCard";

export default function LeadershipSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center">

          <LeaderCard
            name="Rajesh Kumar Biswas"
            role="Founder & Director"
            image="/img/team/rajesh.png"
            socials={{
              linkedin: "https://in.linkedin.com",
              X: "https://x.com",
              youtube: "https://www.youtube.com",
              instagram: "https://www.instagram.com",
            }}
          />

          <LeaderCard
            name="Radha Rani Biswas"
            role="Director"
            image="/img/team/radha.png"
       socials={{
              // linkedin: "https://in.linkedin.com",
              // X: "https://x.com",
              // youtube: "https://www.youtube.com",
              // instagram: "https://www.instagram.com",
            }}
          />

        </div>
        </div>
      </div>
    </section>
  );
}
