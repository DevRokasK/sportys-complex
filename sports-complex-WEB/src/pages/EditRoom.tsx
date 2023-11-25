// EditRoom.tsx
import React, { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';

import { RoomStore } from '../stores/RoomStore';

export interface EditRoomProps {
  store: RoomStore;
}

export const EditRoom: React.FC<EditRoomProps> = ({ store }) => {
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

  return (
    <>
      <header>
        <h1>Edit Room</h1>
      </header>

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
            value={pictureURL}
            onChange={(e) => setPictureURL(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formAdress">
          <Form.Label>Adress</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Adress"
            value={adress}
            onChange={(e) => setAdress(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formMaxClients">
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

        <Button className="report-button" variant="primary">
          Save Changes
        </Button>
      </Form>
    </>
  );
};
