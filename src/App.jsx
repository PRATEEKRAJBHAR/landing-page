import Navbar from "./component/Navbar";
import Heros from "./component/Heros";
import Features from "./component/Features";
import Footer from "./component/Footer";

function App() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <Heros />
      <Features />
      <Footer />
    </div>
  );
}

export default App;
