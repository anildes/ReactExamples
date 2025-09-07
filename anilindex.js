import React from "react";
import ReactDOM from "react-dom/client";

function NameList() {
  const names = ["Anil", "John", "Mary", "Sara", "David"];

  return React.createElement(
    "div",
    null,
    React.createElement("h1", null, "List of Names"),
    React.createElement(
      "ul",
      null,
      names.map((name, index) =>
        React.createElement("li", { key: index }, name)
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(NameList));
