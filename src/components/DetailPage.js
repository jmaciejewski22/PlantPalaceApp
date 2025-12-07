// src/components/DetailPage.js
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/DetailPage.css";

function DetailPage() {
    const { id } = useParams();
    const [plant, setPlant] = useState(null);
    const [harvests, setHarvests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPlantData = async () => {
            try {
                // Fetch plant details
                const plantResponse = await fetch(`https://cpsc4910sq24.s3.amazonaws.com/data/plants/${id}.json`);
                if (!plantResponse.ok) throw new Error("Failed to fetch plant details");
                const plantData = await plantResponse.json();
                setPlant(plantData);

                // Fetch harvest data
                const harvestsResponse = await fetch(`https://cpsc4910sq24.s3.amazonaws.com/data/plants/${id}/harvests.json`);
                if (!harvestsResponse.ok) throw new Error("No harvests recorded");
                const harvestsData = await harvestsResponse.json();

                // Standardize harvest field names to "date" and "quantity"
                const formattedHarvests = harvestsData.map(harvest => ({
                    date: harvest.Date || "Unknown",
                    quantity: harvest.Amount || "No Data"
                }));

                setHarvests(formattedHarvests);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchPlantData();
    }, [id]);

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

    if (loading) return <div className="loading">Loading plant details...</div>;
    if (error) return <div className="error">Error: {error}</div>;
    if (!plant) return <div className="error">Plant not found</div>;

    return (
        <div className="detail-page">
            <h1>{plant.name}</h1>
            <div className="detail-content">
                <div className="plant-details">
                    <img
                        src={getImageUrl(plant.species, plant.cultivar)}
                        alt={`${plant.species} ${plant.cultivar || ""}`}
                        className="detail-image"
                    />
                    <div className="detail-info">
                        <p><strong>Species:</strong> {plant.species}</p>
                        {plant.cultivar && <p><strong>Cultivar:</strong> {plant.cultivar}</p>}
                        {plant.stage ? (
                            <p><strong>Stage:</strong> {plant.stage}</p>
                        ) : (
                            <p><strong>Stage:</strong> <em>Not Available</em></p>
                        )}
                        <p><strong>Location:</strong> {plant.location}</p>
                    </div>
                </div>

                <div className="harvests-section">
                    <h2>Harvests</h2>
                    {harvests.length > 0 ? (
                        <table className="harvests-table">
                            <thead>
                            <tr>
                                <th>Date</th>
                                <th>Amount</th>
                            </tr>
                            </thead>
                            <tbody>
                            {harvests.map((harvest, index) => (
                                <tr key={index} className={index % 2 === 0 ? "even-row" : "odd-row"}>
                                    <td>{harvest.date}</td>
                                    <td>{harvest.quantity}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    ) : (
                        <p className="no-harvests">No harvests recorded</p>
                    )}
                </div>
            </div>
            <Link to="/" className="back-link">Back to All Plants</Link>
        </div>
    );
}

export default DetailPage;
