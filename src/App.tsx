import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Sky from "./pages/sky/Page";
import Home from "./pages/home/page";
import Penteon from "./pages/penteon/page";
import Liverpool from "./pages/liverpool/page";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/Potfolio-Old/" element={<Home />} />
          <Route path="/Potfolio-Old/sky" element={<Sky />} />
          <Route path="/Potfolio-Old/penteon" element={<Penteon />} />
          <Route path="/Potfolio-Old/liverpool" element={<Liverpool />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
