// NewRoom.tsx
import React, { useEffect, useState } from 'react';
//import axios from 'axios';

import { RoomStore } from '../../stores/RoomStore';
import RoomForm from './RoomForm';

export interface EditRoomProps {
  store: RoomStore;
}

export const NewRoom: React.FC<EditRoomProps> = ({ store }) => {
  const [name, setName] = useState<string>("");
  const [pictureURL, setPictureURL] = useState<string>("");
  const [adress, setAdress] = useState<string>("");
  const [maxClients, setMaxClients] = useState<number>(0);
  const [hourlyRate, setHourlyRate] = useState<number>(0);
  const [description, setDescription] = useState<string>("");
  const [isAdultOnly, setIsAdultOnly] = useState<boolean>(false);

  useEffect(() => {
    // Load the selected room's information into the form when the component mounts
    if (store.selectedRoom) {
      setName(store.selectedRoom.name);
      setPictureURL(store.selectedRoom.pictureUrl);
      setAdress(store.selectedRoom.address);
      setMaxClients(store.selectedRoom.maxClients);
      setHourlyRate(store.selectedRoom.personPrice);
      setDescription(store.selectedRoom.description);
      setIsAdultOnly(store.selectedRoom.forAdults);
    }
  }, [store.selectedRoom]);

  const handleChange = (field: string, value: any) => {
    switch (field) {
      case "name":
        setName(value);
        break;
      case "pictureUrl": // Fix the field name
        setPictureURL(value);
        break;
      case "address": // Fix the field name
        setAdress(value);
        break;
      case "peopleLimit":
        setMaxClients(value);
        break;
      case "hourlyRate":
        setHourlyRate(value);
        break;
      case "description":
        setDescription(value);
        break;
      case "isAdultOnly":
        setIsAdultOnly(value);
        break;
      default:
        break;
    }
  };

  const handleSaveChanges = async () => {
    try {
      const roomData = {
        name,
        pictureUrl: pictureURL,
        address: adress,
        peopleLimit: maxClients,
        pricePerPerson: hourlyRate,
        description,
        isAdultOnly: isAdultOnly,
      };

    } catch (error) {
      console.error('Error saving room changes:', error);
    }
  };

  return (
    <>
      <header>
        <h1>Create new Room</h1>
      </header>

      <RoomForm
        name={name}
        pictureUrl={pictureURL}
        address={adress}
        maxClients={maxClients}
        hourlyRate={hourlyRate}
        activityId={0}
        description={description}
        isAccessible={true}
        isAdultOnly={isAdultOnly}
        onChange={handleChange}
        onSubmit={handleSaveChanges} isAccessibleToDisabled={false} />
    </>
  );
};
