import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import { RoomStore } from '../../stores/RoomStore';
import RoomCard from './RoomCard';

interface IRoomsProps {
  store: RoomStore;
}

const Rooms = ({ store }: IRoomsProps) => {
  useEffect(() => {
    store.init();
  }, []);

  return (
    <>
      <header>
        <h1>Rooms</h1>
      </header>

      <Link to="/page/new-room" className="create-room-button">
        Create Room
      </Link>

      {store.loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="flexContainer">
          {store.rooms?.map((room, index) => (
            <RoomCard
              type={
                index === 0
                  ? "topCard"
                  : index === 1 || index === 2
                  ? "secondCard"
                  : "card"
              }
              index={index}
              store={store}
              room={room}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default observer(Rooms);
