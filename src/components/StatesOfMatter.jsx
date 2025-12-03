import React, { useState, useEffect } from "react";
import ice from "../assets/ice.jpg";
import water from "../assets/water.jpg";
import steam from "../assets/steam.jpg";
import "./StatesOfMatter.css";

const StatesOfMatter = () => {
  const [temperature, setTemperature] = useState(24);
  const [state, setState] = useState({ state: "liquid", image: water });

  const IncreaseTemp = () => {
    setTemperature(temperature + 10);
  };
  const DecreaseTemp = () => {
    setTemperature(temperature - 10);
  };
  const ResetTemp = () => {
    setTemperature(24);
  };

  const currentState = () => {
    if (temperature > 100) {
      setState({ state: "gas", image: steam });
    } else if (temperature < 0) {
      setState({ state: "solid", image: ice });
    } else {
      setState({ state: "liquid", image: water });
    }
  };
  useEffect(() => {
    currentState();
  }, [temperature]);

  //  useEffect(()=>{
  // body
  // }, [variable to change])

  return (
    <>
      <div className="container">
        <div className="background">
          <div>Temperature {temperature}</div>
          <img src={state.image} alt={state.state} height={100} width={100} />
          <div>State {state.state}</div>
          <div className="button-container">
            <button onClick={IncreaseTemp}>Heat</button>
            <button onClick={DecreaseTemp}>Cool</button>
            <button onClick={ResetTemp}>Reset</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StatesOfMatter;
