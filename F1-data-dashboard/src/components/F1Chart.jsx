import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

function F1Chart({ events }) {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        // Define month labels
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        // Initialize an array of 12 objects—one for each month
        const data = months.map((month) => ({
            month,
            past: 0,
            upcoming: 0,
        }));

        const today = new Date();

        // Group events by month and count past/upcoming
        events.forEach(event => {
            const eventDate = new Date(event.dateEvent);
            const monthIndex = eventDate.getMonth(); // 0 for January, 11 for December
            if (eventDate < today) {
                data[monthIndex].past += 1;
            } else {
                data[monthIndex].upcoming += 1;
            }
        });

        setChartData(data);
    }, [events]);

    if (!chartData.length) {
        return <p>Loading chart data...</p>;
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <LineChart width={1000} height={400} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                {/* Line for past events in red */}
                <Line type="monotone" dataKey="past" stroke="red" name="Past Events" strokeWidth={3} />
                {/* Line for upcoming events in green */}
                <Line type="monotone" dataKey="upcoming" stroke="green" name="Upcoming Events" strokeWidth={3}/>
            </LineChart>
        </div>
    );
}

export default F1Chart;