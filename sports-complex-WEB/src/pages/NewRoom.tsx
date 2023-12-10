// NewRoom.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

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
      case "pictureUrl": // Fix the field name
        setPictureURL(value);
        break;
      case "address": // Fix the field name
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

  const handleSaveChanges = async () => {
    try {
      const roomData = {
        name,
        pictureUrl: pictureURL, // Fix the field name
        address: adress, // Fix the field name
        peopleLimit: maxClients,
        pricePerPerson: hourlyRate,
        description,
        isAccesable: isAccessible,
        isAccesableToDisabled: isAccessibleToDisabled,
        isAdultOnly: isAdultOnly,
      };

      // Check if it's a new room or an update
      if (store.selectedRoom) {
        // If it's an update, send a PUT request
        await axios.put(`https://localhost:8088/api/rooms/${store.selectedRoom.id}`, roomData);
      } else {
        // If it's a new room, send a POST request
        await axios.post('https://localhost:8088/api/rooms', roomData);
      }

      // Optionally, you can refresh the list of rooms or perform other actions
      // ...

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
