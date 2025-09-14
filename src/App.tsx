import "./App.css";
import icon from "./assets/win95logo.png";
import Clock from "./components/clock/Clock";
import Icon from "./components/icon/Icon";
function App() {
  return (
    <>
      <Icon icon='mycomputer' text='My Computer'/>
      <Icon icon='mycomputer' text='My Computer'/>
            <Icon icon='mycomputer' text='My Computer'/>
      <Icon icon='mycomputer' text='My Computer'/>
            <Icon icon='mycomputer' text='My Computer'/>


      <div className="box">
        <div className="bar">
          <div className="start-button win95-text win95-text-start">
            <img src={icon} alt="icon" className="icon" />
            Start
          </div>
          <Clock></Clock>
        </div>
      </div>
    </>
  );
}

export default App;
