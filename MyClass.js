import React, { Component } from 'react';

class MyClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: ''
    };
  }

  handleChange = (e) => {
    this.setState({ name: e.target.value });
  };

  handleSubmit = () => {
    if (this.state.name.trim() !== '') {
      const newNameObj = { Name: this.state.name };
      this.props.onAddName(newNameObj);
      this.setState({ name: '' }); // Clear input after adding
    }
  };

  render() {
    return (
      <div>
        <input
          type="text"
          value={this.state.name}
          onChange={this.handleChange}
          placeholder="Enter name"
        />
        <button onClick={this.handleSubmit}>Add Name</button>
      </div>
    );
  }
}

export default MyClass;
