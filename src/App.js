import { BrowserRouter, Switch, Route } from "react-router-dom";
import ConsumerLoanDetails from "./components/templates/LoanDetails/ConsumerLoanDetails";
import BusinessLoanDetails from "./components/templates/LoanDetails/BusinessLoanDetails";
import EducationLoanDetails from "./components/templates/LoanDetails/EducationLoanDetails";
import AssetLeaseLoanDetails from "./components/templates/LoanDetails/AssetLeaseLoanDetails";
import AboutPage from "./pages/About";
import HomePage from "./pages/Home";
import LoanFormPage from "./pages/LoanForm";
import ServicesPage from "./pages/Services";
import NotFoundPage from "./pages/NotFound";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Switch>
          
          <Route exact path="/" component={HomePage} />
          <Route path="/about-us" component={AboutPage} />
          <Route exact path="/loans" component={ServicesPage} />
          <Route path="/loans/consumer-loan" component={ConsumerLoanDetails} />
          <Route path="/loans/business-loan" component={BusinessLoanDetails} />
          <Route
            path="/loans/education-loan"
            component={EducationLoanDetails}
          />
          <Route
            path="/loans/asset-lease-loan"
            component={AssetLeaseLoanDetails}
          />
          <Route path="/loans/apply" component={LoanFormPage} />
          <Route path="*" component={NotFoundPage} />
        </Switch>
      </div>
    </BrowserRouter>
  );
}

export default App;
