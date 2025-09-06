import logo from './logo.svg';
import react from 'react';
import './App.css';
import ClassCounter from './Components/ClassCounter';
import FunctionCounter from './Components/FunctionCounter';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Assignment-2 Counter Application</h1>
        <img src={logo} className="App-logo" alt="logo" />
        <div className="App-row">
        <ClassCounter className="App-container"/>
        <FunctionCounter className="App-container"/>
        </div>
      </header>
    </div>
  );
}

export default App;
