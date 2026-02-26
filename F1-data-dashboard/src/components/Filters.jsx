import React from 'react';

function Filters({ items,
    countryFilter,
    setCountryFilter,
    minFormedYear,
    setMinFormedYear,
    typeFilter,
    setTypeFilter
}) {

    // Gather all unique countries from combined items
    const allCountries = Array.from(new Set(items.map(i => i.strCountry).filter(Boolean)));

    // Gather unique formed years (teams only)
    const allFormedYears = Array.from(
        new Set(
            items
                .filter(i => i.itemType === 'team' && i.intFormedYear) // only teams with a year
                .map(i => parseInt(i.intFormedYear, 10))
        )
    ).sort((a, b) => a - b);

    const minYear = allFormedYears[0] || 0;
    const maxYear = allFormedYears[allFormedYears.length - 1] || new Date().getFullYear();

    return (
        <div className="filters">
            <label>
                Country:
                <select
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                >
                    <option value="All">All Countries</option>
                    {allCountries.map((country) => (
                        <option key={country} value={country}>
                            {country}
                        </option>
                    ))}
                </select>
            </label>

            {/* Type Filter (Teams / Tracks / All) */}
            <label>
                Show:
                <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="team">Teams</option>
                    <option value="track">Tracks</option>
                </select>
            </label>

            {/* Minimum Formed Year Filter */}
            <label>
                Year:
                <input
                    type="range"
                    min={minYear}
                    max={maxYear}
                    value={minFormedYear}
                    onChange={(e) => setMinFormedYear(Number(e.target.value))}
                />
                <span>{minFormedYear}</span>
            </label>
        </div>
    );
}


export default Filters;