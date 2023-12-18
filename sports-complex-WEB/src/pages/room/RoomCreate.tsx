import { observer } from 'mobx-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import RoomForm, { RoomFormProperties } from '../../components/room/RoomForm';
import Result from '../../models/Result';
import RoomCreateRequest from '../../models/room/RoomCreateRequest';
import { RoomStore } from '../../stores/RoomStore';

const resolveFormProperties = (navigate: (path: string) => void, setResult: (result: Result) => void, store: RoomStore): RoomFormProperties<RoomCreateRequest> => {
  return {
    onSubmit: async (request, clearForm) => {
      const result = await store.create(request);

      if (typeof result !== 'number') {
        setResult(result);

        return;
      }

      clearForm();

      navigate(`/page/room/${result}`);
    },
    store: store,
    valuesMapper: (values) => ({
      ...values,
      activities: values.activities?.map((activity) => ({ ...activity, activityId: activity.activity.id }))
    })
  }
};

type RoomCreateProperties = {
  store: RoomStore;
};

const RoomCreate = ({ store }: RoomCreateProperties) => {
  const navigate = useNavigate();
  const [result, setResult] = useState<Result>(undefined);

  return (
    <>
      <header>
        <h1>Create new Room</h1>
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

      <div className='mt-3'>
        <RoomForm {...resolveFormProperties(navigate, setResult, store)} />
      </div>
    </>
  );
};

export default observer(RoomCreate);