import Header from "./components/Header";
import ArtifactGrid from "./components/ArtifactGrid";
import SystemLog from "./components/SystemLog";
import Manifesto from "./components/Manifesto";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <ArtifactGrid />
      <SystemLog />
      <Manifesto />
      <Footer />
    </div>
  );
}

export default App;