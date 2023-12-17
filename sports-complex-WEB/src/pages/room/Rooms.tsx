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
  }, [store]);

  const isRegistered = store.rootStore.authContextStore.isAuthenticated;

  return (
    <>
      <header>
        <h1>Rooms</h1>
      </header>

      {store.rootStore.authContextStore.isAdmin && (
        <Link to="/page/new-room" className="create-room-button">
          Create Room
        </Link>
      )}

      {store.loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="flexContainer">
          {isRegistered ?
            <>
              {store.rooms?.map((room, index) => (
                <RoomCard
                  configurationStore={store.rootStore.configurationStore}
                  type={
                    index === 0
                      ? "topCardRec"
                      : index === 1 || index === 2
                        ? "secondCardRec"
                        : "cardRec"
                  }
                  roomStore={store}
                  room={room}
                />
              ))}
            </>
            :
            <>
              {store.rooms?.map((room) => (
                <RoomCard
                  configurationStore={store.rootStore.configurationStore}
                  type={"secondCard"}
                  roomStore={store}
                  room={room}
                />
              ))}
            </>
          }
        </div>
      )}
    </>
  );
};

export default observer(Rooms);
