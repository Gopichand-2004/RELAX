import Header from "./components/Header/Header";
import BillingForm from "./components/BillingForm/BillingForm";
import OrderSummary from "./components/OrderSummary/OrderSummary";

import "./App.css";

function App() {
  return (
    <div className="app">

      <div className="container">

        <Header />

        <div className="main-content">
          <BillingForm />
          <OrderSummary />
        </div>

      </div>

    </div>
  );
}

export default App;