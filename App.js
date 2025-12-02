import React from "react";
import ReactDOM from "react-dom/client";

{
  /* <div id="parent">
<div id="child">
    <h1>IAM H1 tag</h1>
    <h2>Iam h2 tag</h2>
</div>
<div id="child2">
    <h1>IAM H1 tag</h1>
    <h2>Iam h2 tag</h2>
</div>
</div> */
}

/* const heading = React.createElement(
  "h1",
  { id: "heading", abc: "xyz" },
  "Hello world from react!"
); */

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child", key: "1" }, [
    React.createElement("h1", { key: "a" }, "IAM H1 tag"),
    React.createElement("h2", { key: "b" }, "IAM h2 tag"),
  ]),
  React.createElement("div", { id: "child2", key: "2" }, [
    React.createElement("h1", { key: "c" }, "IAM H1 tag"),
    React.createElement("h2", { key: "d" }, "IAM h2 tag"),
  ]),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

console.log(parent);
