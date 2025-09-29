/**
 * Mini e-commerce with advanced js components
 */

import Catalogue from "./components/Catalogue.js";
import Header from "./components/Header.js";

const app = document.getElementById("app");

app.append(
    Header(),
    Catalogue()
)
