import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Header from "../components/Header";
import CadrDetails from "./pages/CadrDetails";

const App = () => {
  return (
  <>
  <Header/>
   <main>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/details/:id" element={<CadrDetails />} />
        </Routes>
      </div>
    </main>
  </>
   
  );
};

export default App;
