import React from 'react';
import './App.css';
import Hello from "./components/HelloEffect"
import Counter from "./components/Toggle"
import Counter2 from "./components/UpDoc"
import Timer from "./components/Timer"
import Toggle from "./components/ToggleOnOff"
import Fetch from "./components/Fetch"
import FetchSC from "./components/FetchStateChange"
import CounterOnce from "./components/Debug"

function App() {
  return (
    <div>
      <Hello />
      <Counter />
      <Counter2 />
      <Timer />
      <Toggle />
      <Fetch />
      <FetchSC />
      <CounterOnce />
    </div>
  );
}

export default App;
