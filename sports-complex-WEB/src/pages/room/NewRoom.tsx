import React, { useState } from 'react';

import Result from '../../models/Result';
import { RoomStore } from '../../stores/RoomStore';
import RoomForm from './RoomForm';

export interface NewRoomProps {
  store: RoomStore;
}

export const NewRoom: React.FC<NewRoomProps> = ({ store }) => {
  const [result, setResult] = useState<Result>(undefined);

  return (
    <>
      <header>
        <h1>Create new Room</h1>
      </header>

      {result && (
        <div className="alert alert-danger" role="alert">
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

      <RoomForm
        store={store}
        onSubmit={async (request) => {
          const result = await store.create(request);

          if (!result) {
            return;
          }

          setResult(result);
        }}
      />
    </>
  );
};
