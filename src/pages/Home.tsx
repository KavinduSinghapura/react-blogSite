import React from "react";
import CategorySlider from "../components/layout/CategorySlider";
import Footer from "../components/layout/Footer";

import HeroSection from "../components/home/HeroSection";
import PostGrid from "../components/home/PostGrid";
import SportsSection from "../components/home/SportsSection";
import VideosSection from "../components/home/VideosSection";
import WeatherWidget from "../components/home/WeatherWidget";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <main className="pb-16">
        <CategorySlider />

        <HeroSection />

        <PostGrid title="| Your Latest Saved Posts" />

        <SportsSection />

        <PostGrid title="| More Recent Posts" />

        <VideosSection />

        <PostGrid title="| All Posts" />

        <WeatherWidget />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
