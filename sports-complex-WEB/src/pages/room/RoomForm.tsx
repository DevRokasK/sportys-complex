import { observer } from 'mobx-react';
import { FormEvent, useRef, useState } from 'react';
import { Button, Col, Container, Form, Row, Table } from 'react-bootstrap';
import Select from 'react-select';

import {
    Input, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow
} from '@fluentui/react-components';
import { Switch } from '@mui/material';

import { IRoomActivity } from '../../models/room/RoomActivity';
import RoomCreateRequest from '../../models/room/RoomCreateRequest';
import RoomStore from '../../stores/RoomStore';

interface RoomFormProps {
  onSubmit: (request: RoomCreateRequest) => Promise<void>;
  store: RoomStore;
}

const RoomForm = ({ onSubmit, store }: RoomFormProps) => {
  const adDisabledRef = useRef<HTMLInputElement>();
  const addressRef = useRef<HTMLInputElement>();
  const availabilityRef = useRef<HTMLInputElement>();
  const descriptionRef = useRef<HTMLTextAreaElement>();
  const forAdultsRef = useRef<HTMLInputElement>();
  const personPriceRef = useRef<HTMLInputElement>();
  const maxClientsRef = useRef<HTMLInputElement>();
  const nameRef = useRef<HTMLInputElement>();
  const pictureUrlRef = useRef<HTMLInputElement>();

  const [activities, setActivities] = useState<IRoomActivity[]>([]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const request: RoomCreateRequest = {
      adDisabled: adDisabledRef.current.value === "true" ? true : false,
      address: addressRef.current.value,
      availability: availabilityRef.current.value === "true" ? true : false,
      description: descriptionRef.current.value,
      forAdults: forAdultsRef.current.value === "true" ? true : false,
      personPrice: Number(personPriceRef.current.value),
      maxClients: Number(maxClientsRef.current.value),
      name: nameRef.current.value,
      pictureUrl: pictureUrlRef.current.value,
      activities: activities.map((a) => ({
        ...a,
        activityId: a.activity.id,
      })),
    };

    await onSubmit(request);
  };

  const changeActivity = (
    name: string,
    mapper: (activityOld: IRoomActivity) => IRoomActivity
  ) => {
    setActivities((activities) =>
      activities.map((a) => (a.activity.name === name ? mapper(a) : a))
    );
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="formRoomName">
              <Form.Label>Room Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter room name"
                ref={nameRef}
                required
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group className="mb-3" controlId="formAddress">
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter address"
                ref={addressRef}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Form.Group className="mb-3" controlId="formPictureURL">
            <Form.Label>Picture URL</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter picture url"
              ref={pictureUrlRef}
              required
            />
          </Form.Group>
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="formMaxClients">
              <Form.Label>Max Clients</Form.Label>
              <Form.Control
                type="int"
                placeholder="Enter max clients"
                ref={maxClientsRef}
                required
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group className="mb-3" controlId="formPersonPrice">
              <Form.Label>Person Price</Form.Label>
              <Form.Control
                type="int"
                placeholder="Enter person price"
                ref={personPriceRef}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Form.Group className="mb-3" controlId="formDescription">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              placeholder="Enter room description"
              ref={descriptionRef}
              required
            />
          </Form.Group>
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="formAvailability">
              <Form.Check
                type="checkbox"
                label="Is Available"
                ref={availabilityRef}
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group className="mb-3" controlId="formForAdults">
              <Form.Check
                type="checkbox"
                label="For Adults Only"
                ref={forAdultsRef}
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group className="mb-3" controlId="formForDisabled">
              <Form.Check
                type="checkbox"
                label="Available For Disabled"
                ref={adDisabledRef}
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="w-100 mb-3">
          <Form.Group>
            <Form.Label>Activities</Form.Label>

            <Table className="w-100 mt-3" striped bordered hover>
              <TableHeader>
                <TableRow>
                  <TableHeaderCell>Name</TableHeaderCell>
                  <TableHeaderCell>Is Active</TableHeaderCell>
                  <TableHeaderCell>Is With Trainer</TableHeaderCell>
                  <TableHeaderCell>Equipment</TableHeaderCell>
                  <TableHeaderCell>Description</TableHeaderCell>
                </TableRow>
              </TableHeader>

              <TableBody>
                {activities.length > 0 ? (
                  activities.map((a) => (
                    <TableRow key={crypto.randomUUID()}>
                      <TableCell>{a.activity.name}</TableCell>

                      <TableCell>
                        <Switch
                          itemProp={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("itemProp") ?? "",
                              (a) => ({
                                ...a,
                                active: !a.active,
                              })
                            );
                          }}
                          value={a.active}
                        />
                      </TableCell>

                      <TableCell>
                        <Switch
                          itemProp={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("itemProp") ?? "",
                              (a) => ({
                                ...a,
                                trainer: !a.trainer,
                              })
                            );
                          }}
                          value={a.trainer}
                        />
                      </TableCell>

                      <TableCell>
                        <Input
                          type="text"
                          itemProp={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("itemProp") ?? "",
                              (a) => ({
                                ...a,
                                providedEquipment: e.target.value ?? "",
                              })
                            );
                          }}
                          value={a.providedEquipment}
                        />
                      </TableCell>

                      <TableCell>
                        <Input
                          type="text"
                          itemProp={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("itemProp") ?? "",
                              (a) => ({
                                ...a,
                                description: e.target.value ?? "",
                              })
                            );
                          }}
                          value={a.description}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5}>No activities added yet</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            <Select
              options={store.activities?.map((a) => ({
                label: a.name,
                value: a,
              }))}
              isClearable
              isSearchable
              isOptionSelected={(o) =>
                activities.find((a) => a.activity.id === o.value.id)
                  ? true
                  : false
              }
              hideSelectedOptions={true}
              closeMenuOnSelect={false}
              value={null}
              onChange={(o) => {
                setActivities((activities) => [
                  ...activities,
                  {
                    active: false,
                    trainer: false,
                    description: "No description set yet",
                    providedEquipment: "None",
                    activity: o.value,
                  },
                ]);
              }}
              placeholder={"Add an room activity"}
              loadingMessage={() => "Loading activities..."}
              noOptionsMessage={() => "There are no activities yet"}
            />
          </Form.Group>
        </Row>

        <Row>
          <Button className="report-button" type="submit">
            Save Changes
          </Button>
        </Row>
      </Form>
    </Container>
  );
};

export default observer(RoomForm);
