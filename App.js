import React from "react";
import { createRoot } from "react-dom/client";

class App extends React.Component {
  constructor(props) {
    super(props);
    // Initial state
    this.state = {
      names: ["Anil", "John", "Mary","Sara","David"]
    };
  }

   handleChange = (e) => {
    this.setState({ newName: e.target.value });
  };

   addName = () => {
    const { newName, names } = this.state;
    if (newName.trim() !== "") {
      this.setState({
        names: [...names, newName],
        newName: "" // clear input
      });
    } else {
      alert("Please enter a name.");
    }
  };

  deleteName = (indexToRemove) => {
  const updatedNames = this.state.names.filter((name, currentIndex) => {
    return currentIndex !== indexToRemove;
  });
  this.setState({ names: updatedNames });
};

  render() {
    return (
      <div>
        <h1>List of Names</h1>
          <input
          type="text"
          placeholder="Enter a name"
          value={this.state.newName}
          onChange={this.handleChange}
        />
        <button onClick={this.addName}>Add</button>
        <ul>
          {this.state.names.map((name, index) => (
            <li key={index}>{name}
             <button onClick={() => this.deleteName(index)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
export default App
