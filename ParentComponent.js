import React, { Component } from 'react';
import MyClass from './MyClass';

class ParentComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      names: []
    };

    // Bind the method so that "this" works correctly
    this.handleAddName = this.handleAddName.bind(this);
  }

  handleAddName(newNameObj) {
    this.setState((prevState) => ({
      names: [...prevState.names, newNameObj]
    }));
  }

  render() {
    return (
      <div>
        <h2>Names List</h2>
        <ul>
          {this.state.names.map((nameObj, index) => (
            <li key={index}>{nameObj.Name}</li>
          ))}
        </ul>
        <MyClass onAddName={this.handleAddName} />
      </div>
    );
  }
}

export default ParentComponent;
