import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import Home from "./routes/Home";
import Result from "./routes/Result";
import OTP from "./routes/OTP";

import { AppProvider } from "./context/AppContext";

import "normalize.css";
import "./styles.scss";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/otp" component={OTP} />
          <Route path="/result" component={Result} />
        </Switch>
      </Router>
    </AppProvider>
  );
}
