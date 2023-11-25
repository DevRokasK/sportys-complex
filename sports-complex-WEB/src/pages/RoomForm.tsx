// RoomForm.tsx
import React from 'react';
import { Button, Form } from 'react-bootstrap';

interface RoomFormProps {
  name: string;
  pictureURL: string;
  adress: string;
  maxClients: number;
  hourlyRate: number;
  description: string;
  isAccessible: boolean;
  isAccessibleToDisabled: boolean;
  isAdultOnly: boolean;
  onChange: (field: string, value: any) => void;
  onSubmit: () => void;
}

const RoomForm: React.FC<RoomFormProps> = ({
  name,
  pictureURL,
  adress,
  maxClients,
  hourlyRate,
  description,
  isAccessible,
  isAccessibleToDisabled,
  isAdultOnly,
  onChange,
  onSubmit,
}) => {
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
          value={pictureURL}
          onChange={(e) => onChange("pictureURL", e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formAdress">
        <Form.Label>Adress</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter Adress"
          value={adress}
          onChange={(e) => onChange("adress", e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formMaxClients">
        <Form.Label>Max Clients</Form.Label>
        <Form.Control
          type="number"
          placeholder="Enter max clients"
          value={maxClients}
          onChange={(e) => onChange("maxClients", Number(e.target.value))}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formHourlyRate">
        <Form.Label>Hourly Rate</Form.Label>
        <Form.Control
          type="number"
          placeholder="Enter hourly rate"
          value={hourlyRate}
          onChange={(e) => onChange("hourlyRate", Number(e.target.value))}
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

      <Form.Group className="mb-3" controlId="formIsAccessibleToDisabled">
        <Form.Check
          type="checkbox"
          label="Is Accessible to Disabled"
          checked={isAccessibleToDisabled}
          onChange={(e) => onChange("isAccessibleToDisabled", e.target.checked)}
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

      <Button className="report-button" variant="primary" onClick={onSubmit}>
        Save Changes
      </Button>
    </Form>
  );
};

export default RoomForm;
