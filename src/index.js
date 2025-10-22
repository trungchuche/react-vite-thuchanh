import React from "react";
import ReactDOM from "react-dom/client";

// tạo component App

function App(){
    return(
        <div>
            <h1>Hello world</h1>
        </div>
    );
}

// render component app vao root
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);