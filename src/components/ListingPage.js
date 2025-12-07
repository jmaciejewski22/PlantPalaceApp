// src/components/ListingPage.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/ListingPage.css";

function ListingPage() {
    const [plants, setPlants] = useState([]);
    const [locations, setLocations] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://cpsc4910sq24.s3.amazonaws.com/data/plants.json")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch plants");
                }
                return response.json();
            })
            .then(data => {
                setPlants(data);

                // Group plants by location
                const groupedLocations = {};
                data.forEach(plant => {
                    if (!groupedLocations[plant.location]) {
                        groupedLocations[plant.location] = [];
                    }
                    groupedLocations[plant.location].push(plant);
                });

                setLocations(groupedLocations);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // Function to dynamically get plant image URLs
    const getImageUrl = (species, cultivar) => {
        let speciesFormatted = species.toLowerCase().replace(/\s/g, "-");

        if (speciesFormatted === "arugula") return "https://cpsc4910sq24.s3.amazonaws.com/images/arugula.jpg";
        if (speciesFormatted === "bell-pepper") return "https://cpsc4910sq24.s3.amazonaws.com/images/bell-pepper.jpg";
        if (speciesFormatted === "lettuce") {
            if (cultivar && cultivar.toLowerCase().includes("butter")) {
                return "https://cpsc4910sq24.s3.amazonaws.com/images/butter-lettuce.jpg";
            } else {
                return "https://cpsc4910sq24.s3.amazonaws.com/images/green-leaf-lettuce.jpg";
            }
        }
        if (speciesFormatted === "strawberry") return "https://cpsc4910sq24.s3.amazonaws.com/images/strawberry.jpg";

        return "https://cpsc4910sq24.s3.amazonaws.com/images/default.jpg"; // Default image
    };

    if (loading) return <div className="loading">Loading plants...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="listing-page">
            <h1>Plant Palace</h1>

            {Object.keys(locations).map(location => (
                <details key={location} className="location-section" open>
                    <summary>{location}</summary>
                    <div className="plants-container">
                        {locations[location].map(plant => (
                            <article key={plant.id} className="plant-card">
                                <div className="plant-image-container">
                                    <img
                                        src={getImageUrl(plant.species, plant.cultivar)}
                                        alt={`${plant.species} ${plant.cultivar || ""}`}
                                        className="plant-image"
                                    />
                                </div>
                                <div className="plant-info">
                                    <Link to={`/plant/${plant.id}`} className="plant-name">
                                        {plant.name}
                                    </Link>
                                    <p><strong>Species:</strong> {plant.species}</p>
                                    {plant.cultivar && <p><strong>Cultivar:</strong> {plant.cultivar}</p>}
                                    {plant.stage ? (
                                        <p><strong>Stage:</strong> {plant.stage}</p>
                                    ) : (
                                        <p><strong>Stage:</strong> <em>Not Available</em></p>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </details>
            ))}
        </div>
    );
}

export default ListingPage;

