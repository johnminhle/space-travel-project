import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import App from "./App.jsx";
import SpacecraftContext from "./context/Context.jsx";

ReactDOM.createRoot(document.getElementById("root"))
        .render(
	        <React.StrictMode>
				<SpacecraftContext>
					<App />
				</SpacecraftContext>
	        </React.StrictMode>
        );
