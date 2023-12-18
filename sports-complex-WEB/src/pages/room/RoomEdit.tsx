import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import RoomForm, { RoomFormProperties } from '../../components/room/RoomForm';
import Result from '../../models/Result';
import { IRoom } from '../../models/room/Room';
import RoomEditRequest from '../../models/room/RoomEditRequest';
import { RoomStore } from '../../stores/RoomStore';

const resolveFormProperties = (navigate: (path: string) => void, room: IRoom, setResult: (result: Result) => void, store: RoomStore): RoomFormProperties<RoomEditRequest> => {
  return {
    onSubmit: async (request) => {
      const result = await store.edit(request, room.id);

      if (!result) {
        navigate(`/page/room/${room.id}`);

        return;
      }

      setResult(result);
    },
    room: room,
    store: store,
    valuesMapper: (values) => ({
      ...values,
      activities: values.activities?.map((activity) => ({ ...activity, activityId: activity.activity.id }))
    })
  }
};

type RoomEditProperties = {
  store: RoomStore;
};

const RoomEdit = ({ store }: RoomEditProperties) => {
  const [room, setRoom] = useState<IRoom | undefined>();
  const url = window.location.pathname.split('/');
  const id = +url[url.length - 1];

  const fetchRoomData = async () => {
    await store.getRoomById(id)
      .then((result) => {
        if (result) {
          setRoom(result);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchRoomData();
  }, [id, store]);

  const navigate = useNavigate();
  const [result, setResult] = useState<Result>(undefined);

  return (
    <>
      <header>
        <h1>Edit Room</h1>
      </header>

      <button
        className='bg-accent-primary-hoverable rounded-1 p-1'
        type="button"
        onClick={() => navigate("/page/rooms", {
          replace: true
        })}>
        🔙 Go back to rooms
      </button>

      {result && (
        <div className="alert alert-danger mt-3" role="alert">
          <strong>{result.message}</strong>

          {result.messages?.length > 0 && (
            <ul>
              {result.messages?.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {room ? (
        <div className='mt-3'>
          <RoomForm {...resolveFormProperties(navigate, room, setResult, store)} />
        </div>
      ) : (
        <div className="alert alert-info mt-3" role="alert">
          <strong>Loading...</strong>
        </div>
      )}
    </>
  );
};

export default observer(RoomEdit);