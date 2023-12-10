import React from 'react';

import { ReviewList } from '../components/review/reviewList';
import { RoomStore } from '../stores/RoomStore';

export interface IRoomProps {
    store: RoomStore;
}

export class RoomInfo extends React.Component<IRoomProps> {

    public render() {
        const url = window.location.pathname.split("/")
        const id = +url[url.length - 1];
        const room = this.props.store.rooms[id];

        return (
            <>
                <header>
                    <h1>Room information</h1>
                </header>

                {room &&
                    <>
                        <div>
                            <img className="card-img-top" src={room.pictureURL} alt="gym image" />
                        </div>

                        <div className="infoBackground">
                            <h5 className="flexItemLarge">Pavadinimas: {room.name}</h5>
                            <p className="flexItemLarge">{room.description}</p>
                            <p className="flexItemLarge">
                                Score: {room.reviewStore.score.toPrecision(2)}
                            </p>
                            <p className="flexItemSmall">People limit: {room.peopleLimit}</p>
                            <p className="flexItemSmall">Price per person: {room.pricePerPerson}</p>
                            <p className="flexItemSmall">Is Accesable: {room.isAccesable}</p>
                            <p className="flexItemSmall">Is accessable to disabled: {room.isAccesableToDisabled ? "Yes" : "No"}</p>
                            <p className="flexItemSmall">Is adults only: {room.isAdultOnly ? "Yes" : "No"}</p>
                        </div>

                        <div className="container">
                            <h2>{room.reviewStore.reviews.length} Reviews</h2>
                            <ReviewList reviewStore={room.reviewStore} />
                        </div>
                    </>
                }
            </>
        );
    }
};