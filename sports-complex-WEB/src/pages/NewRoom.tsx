// NewRoom.tsx
import React, { useEffect, useState } from 'react';

import { RoomStore } from '../stores/RoomStore';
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
  const [isAccessible, setIsAccessible] = useState<boolean>(false);
  const [isAccessibleToDisabled, setIsAccessibleToDisabled] = useState<boolean>(false);
  const [isAdultOnly, setIsAdultOnly] = useState<boolean>(false);

  useEffect(() => {
    // Load the selected room's information into the form when the component mounts
    if (store.selectedRoom) {
      setName(store.selectedRoom.name);
      setPictureURL(store.selectedRoom.pictureURL);
      setAdress(store.selectedRoom.adress);
      setMaxClients(store.selectedRoom.peopleLimit);
      setHourlyRate(store.selectedRoom.pricePerPerson);
      setDescription(store.selectedRoom.description);
      setIsAccessible(store.selectedRoom.isAccesable);
      setIsAccessibleToDisabled(store.selectedRoom.isAccesableToDisabled);
      setIsAdultOnly(store.selectedRoom.isAdultOnly);
    }
  }, [store.selectedRoom]);

  const handleChange = (field: string, value: any) => {
    switch (field) {
      case "name":
        setName(value);
        break;
      case "pictureURL":
        setPictureURL(value);
        break;
      case "adress":
        setAdress(value);
        break;
      case "maxClients":
        setMaxClients(value);
        break;
      case "hourlyRate":
        setHourlyRate(value);
        break;
      case "description":
        setDescription(value);
        break;
      case "isAccessible":
        setIsAccessible(value);
        break;
      case "isAccessibleToDisabled":
        setIsAccessibleToDisabled(value);
        break;
      case "isAdultOnly":
        setIsAdultOnly(value);
        break;
      default:
        break;
    }
  };

  const handleSaveChanges = () => {
    // Handle saving changes to the store or wherever it's needed
    // You can use the values of state variables (name, pictureURL, etc.) here
  };

  return (
    <>
      <header>
        <h1>Create new Room</h1>
      </header>

      <RoomForm
        name={name}
        pictureURL={pictureURL}
        adress={adress}
        maxClients={maxClients}
        hourlyRate={hourlyRate}
        description={description}
        isAccessible={isAccessible}
        isAccessibleToDisabled={isAccessibleToDisabled}
        isAdultOnly={isAdultOnly}
        onChange={handleChange}
        onSubmit={handleSaveChanges}
      />
    </>
  );
};
