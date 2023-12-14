/*
// Room.tsx
import React, { useState, useEffect } from 'react';
import { ReviewList } from '../components/review/reviewList';
import { RoomStore } from '../stores/RoomStore';

export interface IRoomProps {
  store: RoomStore;
  isAdmin: boolean;
}

/*export const RoomInfo: React.FC<IRoomProps> = ({ store, isAdmin }) => {
  const url = window.location.pathname.split('/');
  const id = +url[url.length - 1];

  const [score, setScore] = useState<number>(0);
  const [numReviews, setNumReviews] = useState<number>(0);*/
/*
  const fetchRoomData = async () => {
    try {
      await store.getRoomDetailsById(id);
    } catch (error) {
      console.error('Error fetching room details:', error);
    }
  };

  useEffect(() => {
    fetchRoomData();
  }, [id, store]);

export const Rooms: React.FC<IRoomsProps> = ({ store }) => {
    const [loading, setLoading] = React.useState(true);
    const [confirmDeleteIndex, setConfirmDeleteIndex] = React.useState<number | null>(null);
    const [generateReportIndex, setGenerateReportIndex] = React.useState<number | null>(null);

useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://localhost:8088/api/rooms/${id}');
        const data = await response.json();

        store.setRooms(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching rooms:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [store]);
  const room = store.selectedRoom;

  /*useEffect(() => {
    if (room) {
      setScore(parseFloat(room.reviewStore.score.toPrecision(2)));
      setNumReviews(room.reviewStore.reviews.length);
    }
  }, [room]);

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
            <p className="flexItemLarge">Score: {score}</p>
            <p className="flexItemSmall">Address: {room.address}</p>
            <p className="flexItemSmall">People limit: {room.peopleLimit}</p>
            <p className="flexItemSmall">Price per person: {room.pricePerPerson}</p>
            <p className="flexItemSmall">Is accessible to disabled: {room.isAccesableToDisabled ? 'Yes' : 'No'}</p>
            <p className="flexItemSmall">Is adults only: {room.isAdultOnly ? 'Yes' : 'No'}</p>
          </div>

          <div className="container">
            //<h2>{numReviews} Reviews</h2>
           // <ReviewList reviewStore={room.reviewStore} isAdmin={!isAdmin} />
          </div>
        </>
      )}
    </>
  );
};
*/