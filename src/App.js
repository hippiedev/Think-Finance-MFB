import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoanDetails from "./components/templates/LoanDetails/LoanDetails";
import AboutPage from "./pages/About";
import HomePage from "./pages/Home";
import ServicesPage from './pages/Services';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route exact path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/loans" element={<ServicesPage />} />
          <Route path="/loans/consumer-loans" element={<LoanDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
