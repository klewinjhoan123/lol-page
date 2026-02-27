import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import News from './sections/News';
import Champions from './sections/Champions';
import Style from './sections/Style';
import GameModes from './sections/GameModes';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#010a13]">
      <Navbar />
      <main>
        <Hero />
        <News />
        <Champions />
        <Style />
        <GameModes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
