import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function TeamDetail() {
    const { teamName } = useParams();
    const [teamData, setTeamData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const encodedName = encodeURIComponent(teamName);
        const url = `https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${encodedName}`;
        console.log("Fetching team by name:", url);

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                if (data.teams && data.teams.length > 0) {
                    // Grab the first matching team
                    setTeamData(data.teams[0]);
                } else {
                    throw new Error('No team data found');
                }
            })
            .catch(err => {
                console.error(err);
                setError(err.message);
            });
    }, [teamName]);

    if (error) return <div>Error: {error}</div>;
    if (!teamData) return <div>Loading team data...</div>;

    const imageUrl = teamData.strBadge || teamData.strLogo || teamData.strTeamBadge;

    return (
        <div className="team-detail-container">
            <div className="header-container">
                {imageUrl && (
                    <img src={imageUrl} alt={teamData.strTeam} className="team-image" width="400px"/>
                )}
                <h2>{teamData.strTeam}</h2>
            </div>

            <div className="box team-info-panel">
                <p>Country: {teamData.strCountry}</p>
                <p>Year Formed: {teamData.intFormedYear}</p>
                <p>Description: {teamData.strDescriptionEN || "No description available."}</p>
                {/* Add more fields as needed */}
            </div>
        </div>
    );
}

export default TeamDetail;