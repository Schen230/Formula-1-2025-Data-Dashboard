import React from 'react';
import { Link } from 'react-router-dom';

function ItemList({ items }) {
    return (
        <div className="item-list">
            {items.map((item, index) => {
                if (item.itemType === 'team') {
                    const imageUrl = item.strBadge || item.strLogo || item.strTeamBadge;
                    return (
                        <div key={index} className="item-row team-item">
                            {imageUrl && (
                                <img src={imageUrl} alt={item.strTeam} className="item-image" />
                            )}
                            <div className="item-info">
                                {/* Updated Link for teams */}
                                <Link to={`/detail/teamname/${encodeURIComponent(item.strTeam)}`}>
                                    <h3>{item.strTeam}</h3>
                                </Link>
                                <p>Country: {item.strCountry}</p>
                                <p>Formed: {item.intFormedYear}</p>
                            </div>
                        </div>
                    );
                } else if (item.itemType === 'track') {
                    const imageUrl = item.strThumb;
                    return (
                        <div key={index} className="item-row track-item">
                            {imageUrl && (
                                <img src={imageUrl} alt={item.strEvent} className="item-image" />
                            )}
                            <div className="item-info">
                                {/* Updated Link for events */}
                                <Link to={`/detail/event/${encodeURIComponent(item.strEvent)}`}>
                                    <h3>{item.strEvent}</h3>
                                </Link>
                                <p>Country: {item.strCountry}</p>
                                <p>Date: {item.dateEvent}</p>
                            </div>
                        </div>
                    );
                }
                return null;
            })}
        </div>
    );
}

export default ItemList;