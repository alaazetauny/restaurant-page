import "./App.css";
import Header from "./components/header/Header";
import HeroSection from "./components/hero/HeroSection";
import WelcomeSection from "./components/WelcomeSection";
import DishCard from "./components/dishes/DishCard";
import InfoSection from "./components/info/InfoSection";

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <WelcomeSection />
      <DishCard />
      <InfoSection />
    </>
  );
}

export default App;
