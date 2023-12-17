import { useEffect, useState } from 'react';

import { ReviewList } from '../../components/review/reviewList';
import { Room } from '../../models/room/Room';
import { IConfigurationStore } from '../../stores/ConfigurationStore';
import RoomStore from '../../stores/RoomStore';

export interface IRoomProps {
  configurationStore: IConfigurationStore;
  isAdmin: boolean;
  roomStore: RoomStore;
}

export const RoomInfo = ({ configurationStore, isAdmin, roomStore }: IRoomProps) => {
  const url = window.location.pathname.split('/');
  const id = +url[url.length - 1];

  const fetchRoomData = async () => {
    await roomStore.getRoomById(id)
      .then((result) => {
        if (result) {
          setRoom(result);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const [pictureUrl, setPictureUrl] = useState<string | undefined>();
  const [room, setRoom] = useState<Room | undefined>();

  useEffect(() => {
    if (room) {
      const img = new Image();

      img.onload = () => setPictureUrl(room.pictureUrl);
      img.onerror = () => setPictureUrl(configurationStore.DEFAULT_ROOM_PICTURE_URL);

      img.src = room.pictureUrl;
    }
  }, [room]);

  useEffect(() => {
    fetchRoomData();
  }, [id, roomStore]);

  const [score, setScore] = useState<number>(0);
  const [reviews, setReviews] = useState<number>(0);

  useEffect(() => {
    if (room) {
      setScore(parseFloat(room.reviewStore.score.toPrecision(2)));
      setReviews(room.reviewStore.reviews.length);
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
            <img className="card-img-top" src={pictureUrl} alt="room-image.png" />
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
            <h2>{reviews} reviews</h2>

            <ReviewList reviewStore={room.reviewStore} isAdmin={!isAdmin} isRaport={false} />
          </div>
        </>
      )}
    </>
  );
};