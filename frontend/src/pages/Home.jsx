import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import ShowCard from "../components/Showcard";
import Footer from "../components/Footer";

export default function Home() {
  const shows = [
  { name: "Trending 1", image: "https://picsum.photos/300/450" },
  { name: "Trending 2", image: "https://picsum.photos/200/450" },
  { name: "Trending 3", image: "https://picsum.photos/400/450" },
  { name: "Trending 4", image: "https://picsum.photos/500/450" }
];

  return (
    <div className="bg-black min-h-screen">
      <Navbar />

      <Banner 
        title="Unlimited movies, TV shows, and more" 
        description="Starts at AED 35. Cancel anytime. Ready to watch? Enter your email to create or restart your membership." 
      />

      <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-white text-2xl mb-4">Trending Now</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {shows.map((show, i) => (
            <ShowCard key={i} show={show} />
          ))}
        </div>
      </div>

      {/* Footer should be here, outside the grid */}
      <Footer />
    </div>
  );
}
