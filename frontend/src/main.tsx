import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// StrictMode removed: it double-fires effects in dev, which causes
// FHIR.oauth2.ready() to exchange the authorization code twice → invalid_grant.
ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
