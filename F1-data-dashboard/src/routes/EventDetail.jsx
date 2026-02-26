import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function EventDetail() {
    const { eventName } = useParams();
    const [eventData, setEventData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const url = `https://www.thesportsdb.com/api/v1/json/3/searchevents.php?e=${encodeURIComponent(eventName)}`;
        console.log("Fetching event data from:", url);

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                if (!data.event || data.event.length === 0) {
                    throw new Error("No event data found");
                }

                // Filter out events that are qualifying, practice, or sprint races.
                const validEvents = data.event.filter(
                    e => !/(qualifying|practice|sprint)/i.test(e.strEvent)
                );

                let selectedEvent = null;
                if (validEvents.length > 0) {
                    // Attempt to find an exact match on the event name from the valid events.
                    selectedEvent = validEvents.find(
                        e => e.strEvent.toLowerCase().trim() === eventName.toLowerCase().trim()
                    );
                    // If no exact match, use the first event from the valid list.
                    if (!selectedEvent) {
                        selectedEvent = validEvents[0];
                    }
                } else {
                    // Fallback: if none of the events pass the filter, use the first event from the original data.
                    selectedEvent = data.event[0];
                }

                // If the selected event has no description, try to copy it from another event that does.
                if (!selectedEvent.strDescriptionEN || !selectedEvent.strDescriptionEN.trim()) {
                    const eventWithDescription = data.event.find(
                        e => e.strDescriptionEN && e.strDescriptionEN.trim() !== ""
                    );
                    if (eventWithDescription) {
                        selectedEvent.strDescriptionEN = eventWithDescription.strDescriptionEN;
                    }
                }
                setEventData(selectedEvent);
            })
            .catch(err => {
                console.error(err);
                setError(err.message);
            });
    }, [eventName]);

    if (error) return <div>Error: {error}</div>;
    if (!eventData) return <div>Loading event data...</div>;

    const imageUrl = eventData.strThumb || eventData.strPoster;
    return (
        <div className="event-detail-container">
            <div className="header-container">
                {imageUrl && (
                    <img src={imageUrl} alt={eventData.strEvent} className="event-image" width="650px"/>
                )}
                <h2>{eventData.strEvent}</h2>
            </div>
            <div className="box event-info-panel">
            <p>Season: {eventData.strSeason}</p>
            <p>Country: {eventData.strCountry}</p>
            <p>Date: {eventData.dateEvent}</p>
            <p>Time: {eventData.strTime}</p>
            <p>Venue: {eventData.strVenue}</p>
            <p>
                Description: {eventData.strDescriptionEN || "No description available."}
            </p>
            </div>
        </div>
    );
}

export default EventDetail;