import React from "react";
import { RoomStore } from "../stores/RoomStore";
import { ReviewList } from "../components/review/reviewList";

export interface IRoomProps {
    store: RoomStore;
}

export class RoomInfo extends React.Component<IRoomProps> {

    public render() {
        const url = window.location.pathname.split("/")
        const id = +url[url.length - 1];
        //const room = this.props.store.rooms.filter(room => room.id = +id)[0];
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