import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

function TeamChart({ teams }) {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        if (teams && teams.length) {
            // Group teams by country
            const countByCountry = teams.reduce((acc, team) => {
                const country = team.strCountry || 'Unknown';
                acc[country] = (acc[country] || 0) + 1;
                return acc;
            }, {});

            // Convert the grouped data into an array for Recharts
            const data = Object.keys(countByCountry).map(country => ({
                country,
                count: countByCountry[country]
            }));

            setChartData(data);
        }
    }, [teams]);

    if (!chartData.length) {
        return <p>Loading chart data...</p>;
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <BarChart width={800} height={400} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="country" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
        </div>
    );
}

export default TeamChart;