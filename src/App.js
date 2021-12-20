import { BrowserRouter, Routes, Route } from "react-router-dom";
import AboutPage from "./pages/About";
import HomePage from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
      <Route exact path="/" element={<HomePage/>} />
      <Route path="/about-us" element={<AboutPage/>} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
