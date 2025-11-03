import React from "react";
import HeroCard from "../ui/HeroCard";

const HeroSection = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <HeroCard
          title="How to Drive a Car Safely"
          user="John Doe"
          date="2 days ago"
          imageUrl="https://eu-images.contentstack.com/v3/assets/blt0bbd1b20253587c0/blt4bf1a4090380d5b0/651579e1a95ca40cf4969a68/00-Divo_BUGATTI.jpg?width=1280&auto=webp&quality=80&format=jpg&disable=upscale"
        />

        <HeroCard
          title="How to Make Dance Music"
          user="Jane Smith"
          date="5 hours ago"
          imageUrl="https://media.istockphoto.com/id/886294640/photo/lets-dance-till-morning.jpg?s=612x612&w=0&k=20&c=YVmNTw1s8TJcVC8If1njfL8jDXUl7cfs_QQ7v2k6Xmw="
        />

        <HeroCard
          title="Why I Stopped Using Multiple Monitors"
          user="Alex Ray"
          date="1 day ago"
          imageUrl="https://cdn.mos.cms.futurecdn.net/FUYAofwatKBmPuUzXDNM83.jpg"
        />
      </div>
    </section>
  );
};

export default HeroSection;