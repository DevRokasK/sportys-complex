import React, { useState, useEffect } from 'react';

import { ReviewList } from '../components/review/reviewList';
import { RoomStore } from '../stores/RoomStore';

export interface IRoomProps {
    store: RoomStore;
    isAdmin: boolean;
}

export const RoomInfo: React.FC<IRoomProps> = ({ store, isAdmin }) => {
    const url = window.location.pathname.split("/");
    const id = +url[url.length - 1];
    const room = store.rooms[id];

    const [score, setScore] = useState<number>(0);
    const [numReviews, setNumReviews] = useState<number>(0);
    const [forceUpdate, setForceUpdate] = useState(0);

    useEffect(() => {
        const updateState = () => {
            if (room) {
                setScore(parseFloat(room.reviewStore.score.toPrecision(2)));
                setNumReviews(room.reviewStore.reviews.length);
            }
        };

        updateState();
        setForceUpdate(prev => prev + 1);
    }, [room, forceUpdate]);

    return (
        <>
            <header>
                <h1>Room information</h1>
            </header>

            {room && (
                <>
                    <div>
                        <img className="card-img-top" src={room.pictureURL} alt="gym image" />
                    </div>

                    <div className="infoBackground">
                        <h5 className="flexItemLarge">{room.name}</h5>
                        <p className="flexItemLarge">{room.description}</p>
                        <p className="flexItemLarge">
                            Score: {score}
                        </p>
                        <p className="flexItemSmall">People limit: {room.peopleLimit}</p>
                        <p className="flexItemSmall">Price per person: {room.pricePerPerson}</p>
                        <p className="flexItemSmall">Is accessible to disabled: {room.isAccesableToDisabled ? "Yes" : "No"}</p>
                        <p className="flexItemSmall">Is adults only: {room.isAdultOnly ? "Yes" : "No"}</p>
                    </div>

                    <div className="container">
                        <h2>{numReviews} Reviews</h2>
                        <ReviewList reviewStore={room.reviewStore} isAdmin={isAdmin} />
                    </div>
                </>
            )}
        </>
    );
};