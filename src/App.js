import { BrowserRouter, Switch, Route } from "react-router-dom";
import LoanDetails from "./components/templates/LoanDetails/LoanDetails";
import AboutPage from "./pages/About";
import HomePage from "./pages/Home";
import LoanFormPage from "./pages/LoanForm";
import ServicesPage from './pages/Services';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/about-us" component={AboutPage} />
          <Route exact path="/loans" component={ServicesPage} />
          <Route path="/loans/consumer-loans" component={LoanDetails} />
          <Route path="/loans/apply" component={LoanFormPage} />
        </Switch>
      </div>
    </BrowserRouter>
  );
}

export default App;
