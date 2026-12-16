// App.js
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import Header from "./views/templates/Header";
import Footer from "./views/templates/Footer";
import Pages from "./views/pages/Pages";

const App = () => {
    return (
        <Router>
            <div className="app" data-testid="app-component">
                <Header />
                <main className="main">
                    <Pages />
                </main>
                <Footer />
            </div>
        </Router>
    );
};

export default App;
