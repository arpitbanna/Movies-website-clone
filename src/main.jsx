import { createRoot } from "react-dom/client";
import { App } from "./App";
import './index.css'

let jsx = (
  <App/>
)

createRoot(document.getElementById('root')).render(jsx)