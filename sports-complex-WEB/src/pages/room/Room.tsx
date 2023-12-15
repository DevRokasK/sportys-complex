import React, { useEffect, useState } from 'react';

import { ReviewList } from '../../components/review/reviewList';
import { RoomStore } from '../../stores/RoomStore';

export interface IRoomProps {
  store: RoomStore;
  isAdmin: boolean;
}

export const RoomInfo: React.FC<IRoomProps> = ({ store, isAdmin }) => {
  const url = window.location.pathname.split('/');
  const id = +url[url.length - 1];

  const [score, setScore] = useState<number>(0);
  const [numReviews, setNumReviews] = useState<number>(0);

  const fetchRoomData = async () => {
    try {
      await store.getRoomDetailsById(id);
      console.log("Room details:", store.selectedRoom);
    } catch (error) {
      console.error('Error fetching room details:', error);
    }
  };

  useEffect(() => {
    console.log("Room info:", room);
    fetchRoomData();
    console.log("Fetching room data...");
  }, [id, store]);

  const room = store.selectedRoom;

  useEffect(() => {
    //console.log("Room info:", room);
    if (room) {
      //console.log("Score:", room.reviewStore.score);
      //console.log("Num reviews:", room.reviewStore.reviews.length);
      //console.log("People limit:", room.maxClients);
      //console.log("Price per person:", room.personPrice);
      setScore(parseFloat(room.reviewStore.score.toPrecision(2)));
      setNumReviews(room.reviewStore.reviews.length);
    }
  }, [room]);

  /*
  useEffect(() => {
    console.log("Room info:", room);
    // Užtikrina, kad palikus kambario informacijos puslapį selectedRoom būtų nustatomas į null
    return () => {
      console.log("Unmounting RoomInfo component");
      store.selectRoom(null);
    };
  }, [room, store]);
  */


  return (
    <>
      <header>
        <h1>Room information</h1>
      </header>

      {room && (
        <>
          <div>
            <img className="card-img-top" src={room.pictureUrl} alt="gym image" />
          </div>

          <div className="infoBackground">
            <h5 className="flexItemLarge">{room.name}</h5>
            <p className="flexItemLarge">{room.description}</p>
            <p className="flexItemLarge">Score: {score}</p>
            <p className="flexItemLarge">Adress: {room.address}</p>
            <p className="flexItemSmall">People limit: {room.maxClients}</p>

            {room.maxClients !== undefined && (
              <p className="flexItemSmall">People limit: {room.maxClients}</p>
            )}

            {room.personPrice !== undefined && (
              <p className="flexItemSmall">Price per person: {room.personPrice}</p>
            )}

            <p className="flexItemSmall">Is adults only: {room.forAdults ? 'Yes' : 'No'}</p>
          </div>

          <div className="container">
            <h2>{numReviews} Reviews</h2>
            <ReviewList reviewStore={room.reviewStore} isAdmin={isAdmin} isRaport={false} />
          </div>
        </>
      )}

    </>
  );

  
};
