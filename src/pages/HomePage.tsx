import Hero from "@/components/home/Hero";
import Catalog from "@/components/home/Catalog";
import News from "@/components/home/News";

function HomePage() {
  return (
    <>
      <Hero />

      <div className="wrap">
        <Catalog />
        <News />
      </div>
    </>
  );
}

export default HomePage;