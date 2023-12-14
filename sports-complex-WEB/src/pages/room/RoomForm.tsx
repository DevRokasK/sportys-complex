// RoomForm.tsx
import React from 'react';
import { Button, Form } from 'react-bootstrap';

interface RoomFormProps {
  name: string;
  pictureUrl: string;
  address: string;
  maxClients: number;
  hourlyRate: number;
  activityId: number;
  description: string;
  isAccessible: boolean;
  isAccessibleToDisabled: boolean;
  isAdultOnly: boolean;
  onChange: (field: string, value: any) => void;
  onSubmit: () => void;
}

const RoomForm: React.FC<RoomFormProps> = ({
  name,
  pictureUrl,
  address,
  maxClients,
  hourlyRate,
  activityId,
  description,
  isAccessible,
  isAccessibleToDisabled,
  isAdultOnly,
  onChange,
  onSubmit,
}) => {
  const handleSubmit = async () => {
    const roomData = {
      RoomName: name,
      Picture: pictureUrl,
      Address: address,
      MaxClients: maxClients,
      HourlyRate: hourlyRate,
      ActivityId: activityId,
      Description: description,
      AdDisabled: isAccessibleToDisabled,
      IsAccesible: isAccessible,
      ForAdults: isAdultOnly,
      // Pridėkite arba pakeiskite laukus pagal poreikį
      // ...

    };

    try {
      const response = await fetch('https://localhost:8088/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(roomData),
      });

      if (response.ok) {
        console.log('Room created successfully');
        onSubmit();
      } else {
        console.error('Error creating room 61:', response.statusText);
      }
    } catch (error) {
      console.error('Error creating room 64:', error);
    }
  };

  return (
    <Form>
      <Form.Group className="mb-3" controlId="formRoomName">
        <Form.Label>Room Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter room name"
          value={name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formPictureURL">
        <Form.Label>Picture URL</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter picture URL"
          value={pictureUrl}
          onChange={(e) => onChange("pictureUrl", e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formAddress">
        <Form.Label>Address</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter address"
          value={address}
          onChange={(e) => onChange("address", e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formMaxClients">
        <Form.Label>Max Clients</Form.Label>
        <Form.Control
          type="int"
          placeholder="Enter max clients"
          value={maxClients}
          onChange={(e) => onChange("maxClients", Number(e.target.value))}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formHourlyRate">
        <Form.Label>Hourly Rate</Form.Label>
        <Form.Control
          type="int"
          placeholder="Enter hourly rate"
          value={hourlyRate}
          onChange={(e) => onChange("hourlyRate", Number(e.target.value))}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="activityId">
        <Form.Label>ActivityId</Form.Label>
        <Form.Control
          type="int"
          placeholder="Enter activity id"
          value={activityId}
          onChange={(e) => onChange("activityId", Number(e.target.value))}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formDescription">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          placeholder="Enter room description"
          value={description}
          onChange={(e) => onChange("description", e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formIsAccessible">
        <Form.Check
          type="checkbox"
          label="Is Accessible"
          checked={isAccessible}
          onChange={(e) => onChange("isAccessible", e.target.checked)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formIsAdultOnly">
        <Form.Check
          type="checkbox"
          label="Is Adult Only"
          checked={isAdultOnly}
          onChange={(e) => onChange("isAdultOnly", e.target.checked)}
        />
      </Form.Group>

      {/* Pridėkite arba pakeiskite kitus laukus pagal poreikį */}
      
      <Button className="report-button" variant="primary" onClick={handleSubmit}>
        Save Changes
      </Button>
    </Form>
  );
};

export default RoomForm;
