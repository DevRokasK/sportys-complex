import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Divider } from '@fluentui/react-components';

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

  const [score, setScore] = useState<string>();
  const [reviews, setReviews] = useState<string>();

  useEffect(() => {
    if (room) {
      setScore(isNaN(room.reviewStore.score) ? '?' : room.reviewStore.score.toPrecision(2));

      setReviews(room.reviewStore.reviews.length + '');
    }
  }, [room]);

  const navigate = useNavigate();

  return (
    <>
      <header>
        <h1>Room information</h1>
      </header>

      <button
        className='bg-accent-primary-hoverable rounded-1 p-1'
        type="button"
        onClick={() => navigate("/page/rooms", {
          replace: true
        })}>
        Go back to rooms
      </button>

      {room && (
        <div className='mt-3'>
          <div>
            <img className="card-img-top" src={pictureUrl} alt="room-image.png" />
          </div>

          <div className="infoBackground">
            <h5 className="flexItemLarge">{room.name}</h5>

            <p className="flexItemLarge">{room.description}</p>

            {score !== '?' && (
              <p className="flexItemLarge">📑 <strong>Reviewed by:</strong> ⌞ {score + ' ⭐'} ⌝</p>
            )}

            <p className="flexItemLarge">🛣️ <strong>Address:</strong> {room.address}</p>

            <Divider />

            <p className="flexItemSmall">🔞 <strong>18+ only:</strong> {room.forAdults ? 'Yes' : 'No'}</p>
            <p className="flexItemSmall">🤼 <strong>Clients allowed per session:</strong> {room.maxClients}</p>
            <p className="flexItemSmall">📅 <strong>Available to reserve:</strong> {room.availability ? 'Yes' : 'No'}</p>
            <p className="flexItemSmall">💶 <strong>Person price:</strong> {room.personPrice}</p>
            <p className="flexItemSmall">♿ <strong>Supporting disabled people:</strong> {room.adDisabled ? 'Yes' : 'No'}</p>
            <p className="flexItemSmall">🕒 <strong>Session duration:</strong> 2 hours</p>

            <Divider />

            <p className="flexItemLarge">👥 <strong>Activities:</strong> {(room.activities && room.activities.length > 0) ? '' : 'None yet'}</p>

            {room.activities && (
              <ul>
                {room.activities.map((ra) => (
                  <li key={ra.activity.id}>
                    <p className="flexItemLarge">📅 <strong>Activity:</strong> {ra.activity.name}</p>
                    <p className="flexItemSmall"> - 📝 <strong>Description:</strong> {ra.activity.description}</p>
                    <p className="flexItemSmall"> - 🕒 <strong>Recommended people count:</strong> {ra.activity.recommendedClients}</p>
                    <p className="flexItemSmall"> - 🤸 <strong>With trainer:</strong> {ra.trainer ? 'Yes' : 'No'}</p>
                    <p className="flexItemSmall"> - ⚙️ <strong>Equipment</strong> {ra.providedEquipment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="container">
            <h2>{reviews} reviews given</h2>

            <ReviewList reviewStore={room.reviewStore} isAdmin={isAdmin} isRaport={false} />
          </div>
        </div>
      ) || (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
    </>
  );
};