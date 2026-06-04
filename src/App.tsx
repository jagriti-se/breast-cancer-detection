import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Algorithms from "./components/Algorithms";
import Dataset from "./components/Dataset";
import Results from "./components/Results";
import Pipeline from "./components/Pipeline";
import Demo from "./components/Demo";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Overview />
      <Algorithms />
      <Dataset />
      <Results />
      <Pipeline />
      <Demo />
      <Footer />
    </div>
  );
}
