import React, { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import axios from 'axios';

import { RoomStore } from '../../stores/RoomStore';

export interface EditRoomProps {
  store: RoomStore;
}

export const EditRoom: React.FC<EditRoomProps> = ({ store }) => {
  const [name, setName] = useState<string>("");
  const [pictureUrl, setPictureUrl] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [maxClients, setMaxClients] = useState<number>(0);
  const [hourlyRate, setHourlyRate] = useState<number>(0);
  const [description, setDescription] = useState<string>("");
  const [isAccessible, setIsAccessible] = useState<boolean>(false);
  const [isAccessibleToDisabled, setIsAccessibleToDisabled] = useState<boolean>(false);
  const [isAdultOnly, setIsAdultOnly] = useState<boolean>(false);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load the selected room's information into the form when the component mounts
    const fetchRoomDetails = async () => {
      if (store.selectedRoom && store.selectedRoom.id) {
        try {
          const response = await axios.get(`https://localhost:8088/api/rooms/${store.selectedRoom.id}`);
          const roomDetails = response.data;

          setName(roomDetails.name);
          setPictureUrl(roomDetails.pictureURL);
          setAddress(roomDetails.address);
          setMaxClients(roomDetails.maxClients);
          setHourlyRate(roomDetails.pricePerPerson);
          setDescription(roomDetails.description);
          setIsAccessible(roomDetails.isAccesable);
          setIsAccessibleToDisabled(roomDetails.isAccesableToDisabled);
          setIsAdultOnly(roomDetails.isAdultOnly);
        } catch (error) {
          console.error('Error fetching room details:', error);
          setError('Error fetching room details');
        }
      }
    };

    fetchRoomDetails();
  }, [store.selectedRoom]);

  const updateRoomOnServer = async () => {
    try {
      if (store.selectedRoom) {
        await axios.put(`https://localhost:8088/api/rooms/${store.selectedRoom.id}`, {
          RoomName: name,
          Picture: pictureUrl,
          Address: address,
          MaxClients: maxClients,
          HourlyRate: hourlyRate,
          Description: description,
          isAccesable: isAccessible,
          isAccesableToDisabled: isAccessibleToDisabled,
          ForAdults: isAdultOnly,
        });
      }
    } catch (error) {
      console.error('Error updating room on the server:', error);
      setError('Error updating room on the server');
    }
  };

  const saveChanges = async () => {
    if (store.selectedRoom) {
      store.selectedRoom.name = name;
      store.selectedRoom.pictureUrl = pictureUrl;
      store.selectedRoom.address = address;
      store.selectedRoom.maxClients = maxClients;
      store.selectedRoom.personPrice = hourlyRate;
      store.selectedRoom.description = description;
      store.selectedRoom.isAccesable = isAccessible;
      store.selectedRoom.isAccesableToDisabled = isAccessibleToDisabled;
      store.selectedRoom.forAdults = isAdultOnly;

      try {
        // Save changes to the server
        await updateRoomOnServer();

        // Redirect to the room details page after saving changes
        window.location.href = `/page/rooms/${store.selectedRoom.id}`;
      } catch (error) {
        console.error('Error saving room changes:', error);
        setError('Error saving room changes');
      }
    }
  };

  return (
    <>
      <header>
        <h1>Edit Room</h1>
      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <Form>
        <Form.Group className="mb-3" controlId="formRoomName">
          <Form.Label>Room Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter room name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPictureURL">
          <Form.Label>Picture URL</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter picture URL"
            value={pictureUrl}
            onChange={(e) => setPictureUrl(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formAddress">
          <Form.Label>Address</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPeopleLimit">
          <Form.Label>Max Clients</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter max clients"
            value={maxClients}
            onChange={(e) => setMaxClients(Number(e.target.value))}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formHourlyRate">
          <Form.Label>Hourly Rate</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter hourly rate"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            placeholder="Enter room description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formIsAccessible">
          <Form.Check
            type="checkbox"
            label="Is Accessible"
            checked={isAccessible}
            onChange={(e) => setIsAccessible(e.target.checked)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formIsAccessibleToDisabled">
          <Form.Check
            type="checkbox"
            label="Is Accessible to Disabled"
            checked={isAccessibleToDisabled}
            onChange={(e) => setIsAccessibleToDisabled(e.target.checked)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formIsAdultOnly">
          <Form.Check
            type="checkbox"
            label="Is Adult Only"
            checked={isAdultOnly}
            onChange={(e) => setIsAdultOnly(e.target.checked)}
          />
        </Form.Group>

        <Button className="report-button" variant="primary" onClick={saveChanges}>
          Save Changes
        </Button>
      </Form>
    </>
  );
};

export default EditRoom;
