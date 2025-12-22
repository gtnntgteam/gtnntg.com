import React from "react";
import "./App.css";
import Hello from "./components/hello";

class App extends React.Component {
  render() {
    return (
      <>
        <Hello message="This is test message for github Deploy" />
      </>
    );
  }
}

export default App;
