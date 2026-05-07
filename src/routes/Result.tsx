import React, { useContext } from "react";
import Button from "../Button";
import { AppContext } from "../context/AppContext";

import { useHistory } from "react-router-dom";

const Result: React.FC = () => {
  const { state, setState } = useContext(AppContext);
  const history = useHistory();

  const resetExample = () => {
    setState({
      currentOperation: "token",
      loading: false
    });
    history.push("/");
  };

  return (
    <>
      <div className="success-wrapper">
        <div className="success-icon">✓</div>
        <p className="success-title">Cobro exitoso</p>
        <pre className="success-code">
          <code>{JSON.stringify(state.chargeResponse, null, 2)}</code>
        </pre>

        <Button
          className="option-button"
          onClick={resetExample}
          disabled={state.loading}
        >
          Reiniciar ejemplo
        </Button>
      </div>
    </>
  );
};

export default Result;
