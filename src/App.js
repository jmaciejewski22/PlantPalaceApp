import React from "react";
import { Routes, Route } from "react-router-dom";
import ListingPage from "./components/ListingPage";
import DetailPage from "./components/DetailPage";
import "./styles/App.css";

function App() {
    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<ListingPage />} />
                <Route path="/plant/:id" element={<DetailPage />} />
            </Routes>
        </div>
    );
}

export default App;
