import React from 'react';

function SummaryStats({ items }) {
    const totalTeams = items.filter(i => i.itemType === 'team').length;
    const totalTracks = items.filter(i => i.itemType === 'track').length;
    const uniqueCountries = new Set(items.map(i => i.strCountry)).size;

    return (
        <div className="summary-stats">
            <p>Total Teams: {totalTeams}</p>
            <p>Total Tracks: {totalTracks}</p>
            <p>Unique Countries: {uniqueCountries}</p>
        </div>
    );
}

export default SummaryStats;