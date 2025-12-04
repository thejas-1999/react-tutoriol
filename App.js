import React from "react";
import ReactDOM from "react-dom/client";

/* Header
-Logo
-Nav-items
Body
-search
-rest-container
Footer
-copyright
-links */

const App = () => {
  return <div className="app"></div>;
};

const heading = React.createElement("h1", null, "Hello world");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
