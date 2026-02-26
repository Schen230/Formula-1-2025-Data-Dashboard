import React, { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import Filters from './Filters';
import SummaryStats from './SummaryStats';
import ItemList from './ItemList';
import F1Chart from './F1Chart';
import TeamChart from './TeamChart';

const F1_LOGO_URL = 'https://www.thesportsdb.com/images/media/league/badgearchive/klwkya1740426028.png';

function Dashboard() {
    const [items, setItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [countryFilter, setCountryFilter] = useState('All');
    const [error, setError] = useState(null);
    const [nextRace, setNextRace] = useState(null);
    const [minFormedYear, setMinFormedYear] = useState(0);
    const [typeFilter, setTypeFilter] = useState('all');

    useEffect(() => {
        async function fetchData() {
            try {
                const [teamsData, eventsData] = await Promise.all([
                    fetch('https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=Formula%201').then(res => res.json()),
                    fetch('https://www.thesportsdb.com/api/v1/json/3/eventsseason.php?id=4370&s=2025').then(res => res.json()),
                ]);

                // Process teams
                const teams = teamsData?.teams?.map(t => ({ ...t, itemType: 'team' })) || [];

                // Process events: filter out non–main race events (qualifying, practice, sprint)
                const events = (eventsData?.events || [])
                    .filter(e => {
                        const eventNameLower = e.strEvent.toLowerCase();
                        return !/(qualifying|practice|sprint)/.test(eventNameLower);
                    })
                    .map(e => ({ ...e, itemType: 'track' }));

                // Combine teams + events
                const combined = [...teams, ...events];
                if (combined.length === 0) {
                    throw new Error('No F1 data found.');
                }
                setItems(combined);

                const nextUpcoming = getNextUpcomingRace(events);
                setNextRace(nextUpcoming);
            } catch (err) {
                console.error('Error fetching F1 data:', err);
                setError(err.message);
            }
        }
        fetchData();
    }, []);

    function getNextUpcomingRace(allEvents) {
        const today = new Date();
        const upcoming = allEvents.filter(evt => new Date(evt.dateEvent) >= today);
        upcoming.sort((a, b) => new Date(a.dateEvent) - new Date(b.dateEvent));
        return upcoming[0] || null;
    }

    // Filter items
    const filteredItems = items
        .filter(item => {
            const name = item.itemType === 'team' ? item.strTeam : item.strEvent;
            return name?.toLowerCase().includes(searchTerm.toLowerCase());
        })
        .filter(item => {
            if (countryFilter === 'All') return true;
            return item.strCountry === countryFilter;
        })
        .filter(item => {
            if (item.itemType !== 'team') return true;
            const formedYear = parseInt(item.intFormedYear, 10) || 0;
            return formedYear >= minFormedYear;
        })
        .filter(item => {
            if (typeFilter === 'all') return true;
            return item.itemType === typeFilter;
        });

    // Get only race events for the chart (tracks)
    const raceEvents = items.filter(item => item.itemType === 'track');
    const teams = items.filter(item => item.itemType === 'team');

    return (
        <div className="dashboard-container">
            {/* Main Content */}
            <div className="main-content">
                {/* Header Container */}
                <header className="header-container">
                    <h1>Formula 1 Dashboard</h1>
                    <h2>Sunny Chen | Z23304224</h2>
                    <img src={F1_LOGO_URL} alt="F1 Logo" className="f1-logo" />
                    {error && <p className="error-text">{error}</p>}
                </header>

                {/* Chart Container: Positioned below header */}
                <section className="chart-container">
                    <F1Chart events={raceEvents} />
                </section>

                <section className="chart-container">
                    <TeamChart teams={teams} />
                </section>

                {/* Info Section: Next Race and Filters side by side */}
                <section className="info-container">
                    <div className="box next-race-panel">
                        {nextRace ? (
                            <>
                                <h2>Next Upcoming Race</h2>
                                {nextRace.strThumb && (
                                    <img
                                        src={nextRace.strThumb}
                                        alt={nextRace.strEvent}
                                        className="next-race-image"
                                    />
                                )}
                                <p>{nextRace.strEvent}</p>
                                <p>{nextRace.strCountry}</p>
                                <p>{nextRace.dateEvent}</p>
                            </>
                        ) : (
                            <p>No upcoming race Found</p>
                        )}
                    </div>

                    <div className="box right-panel">
                        <SummaryStats items={filteredItems} />
                        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                        <Filters
                            items={items}
                            countryFilter={countryFilter}
                            setCountryFilter={setCountryFilter}
                            minFormedYear={minFormedYear}
                            setMinFormedYear={setMinFormedYear}
                            typeFilter={typeFilter}
                            setTypeFilter={setTypeFilter}
                        />
                    </div>
                </section>

                {/* Item List Section */}
                <section className="main-section">
                    <ItemList items={filteredItems} />
                </section>
            </div>
        </div>
    );
}

export default Dashboard;