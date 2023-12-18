import { observer } from 'mobx-react';
import { FormEvent, useRef, useState } from 'react';
import { Col, Container, Form, Row, Table } from 'react-bootstrap';
import Select from 'react-select';

import {
    Input, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow
} from '@fluentui/react-components';
import { Switch } from '@mui/material';

import { IRoom } from '../../models/room/Room';
import { IRoomActivity } from '../../models/room/RoomActivity';
import RoomFormValues from '../../models/room/RoomFormValues';
import RoomStore from '../../stores/RoomStore';

type RoomFormProperties<T> = {
  onSubmit: (request: T, clearForm: () => void) => Promise<void>;
  room?: IRoom;
  store: RoomStore;
  valuesMapper: (values: RoomFormValues) => T;
};

const RoomForm = <T,>({ onSubmit, room, store, valuesMapper }: RoomFormProperties<T>) => {
  const adDisabledRef = useRef<HTMLInputElement>();
  const addressRef = useRef<HTMLInputElement>();
  const availabilityRef = useRef<HTMLInputElement>();
  const descriptionRef = useRef<HTMLTextAreaElement>();
  const forAdultsRef = useRef<HTMLInputElement>();
  const personPriceRef = useRef<HTMLInputElement>();
  const maxClientsRef = useRef<HTMLInputElement>();
  const nameRef = useRef<HTMLInputElement>();
  const pictureUrlRef = useRef<HTMLInputElement>();
  const activitiesRef = useRef<IRoomActivity[]>(room?.activities ?? []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const values: RoomFormValues = {
      adDisabled: adDisabledRef.current?.checked ?? false,
      address: addressRef.current?.value ?? "",
      availability: availabilityRef.current?.checked ?? false,
      description: descriptionRef.current?.value ?? "",
      forAdults: forAdultsRef.current?.checked ?? false,
      maxClients: parseInt(maxClientsRef.current?.value ?? "0"),
      name: nameRef.current?.value ?? "",
      personPrice: parseInt(personPriceRef.current?.value ?? "0"),
      pictureUrl: pictureUrlRef.current?.value ?? "",
      activities: activitiesRef.current ?? []
    };

    await onSubmit(valuesMapper(values), () => {
      adDisabledRef.current.checked = false;
      addressRef.current.value = "";
      availabilityRef.current.checked = false;
      descriptionRef.current.value = "";
      forAdultsRef.current.checked = false;
      maxClientsRef.current.value = "";
      nameRef.current.value = "";
      personPriceRef.current.value = "";
      pictureUrlRef.current.value = "";
      activitiesRef.current = [];
    });
  };

  const [, rerender] = useState({});

  const addActivity = (activity: IRoomActivity) => {
    activitiesRef.current.push(activity);

    rerender({});
  };

  const changeActivity = (
    name: string,
    mapper: (old: IRoomActivity) => IRoomActivity
  ) => {
    activitiesRef.current = activitiesRef.current.map((a) => (a.activity.name === name ? mapper(a) : a));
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
                defaultValue={room?.name ?? ""}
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
                defaultValue={room?.address ?? ""}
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
              defaultValue={room?.pictureUrl ?? ""}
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
                defaultValue={room?.maxClients ?? ""}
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
                defaultValue={room?.personPrice ?? ""}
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
              defaultValue={room?.description ?? ""}
            />
          </Form.Group>
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="formAvailability">
              <Form.Check
                label="Is Available"
                ref={availabilityRef}
                defaultChecked={room?.availability ?? false}
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group className="mb-3" controlId="formForAdults">
              <Form.Check
                label="For Adults Only"
                ref={forAdultsRef}
                defaultChecked={room?.forAdults ?? false}
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group className="mb-3" controlId="formForDisabled">
              <Form.Check
                label="Available For Disabled"
                ref={adDisabledRef}
                defaultChecked={room?.adDisabled ?? false}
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
                {activitiesRef.current.length > 0 ? (
                  activitiesRef.current.map((a) => (
                    <TableRow key={a.activity.name}>
                      <TableCell>{a.activity.name}</TableCell>

                      <TableCell>
                        <Switch
                          name={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("name") ?? "",
                              (a) => {
                                e.target.checked = !a.active;

                                return {
                                  ...a,
                                  active: !a.active,
                                };
                              }
                            );

                          }}
                          defaultChecked={a.active}
                        />
                      </TableCell>

                      <TableCell>
                        <Switch
                          name={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("name") ?? "",
                              (a) => {
                                e.target.checked = !a.trainer;

                                return {
                                  ...a,
                                  trainer: !a.trainer,
                                };
                              }
                            );
                          }}
                          defaultChecked={a.trainer}
                        />
                      </TableCell>

                      <TableCell>
                        <Input
                          className='w-100'
                          type="text"
                          name={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("name") ?? "",
                              (a) => ({
                                ...a,
                                providedEquipment: e.target.value ?? "",
                              })
                            );
                          }}
                          defaultValue={a.providedEquipment}
                        />
                      </TableCell>

                      <TableCell>
                        <Input
                          className='w-100'
                          type="text"
                          name={a.activity.name}
                          onChange={(e) => {
                            changeActivity(
                              e.target.getAttribute("name") ?? "",
                              (a) => ({
                                ...a,
                                description: e.target.value ?? "",
                              })
                            );
                          }}
                          defaultValue={a.description}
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
              options={store?.activities?.map((a) => ({
                label: a.name,
                value: a,
              }))}
              isClearable
              isSearchable
              isOptionSelected={(o) =>
                activitiesRef.current.find((a) => a.activity.id === o.value.id)
                  ? true
                  : false
              }
              hideSelectedOptions={true}
              closeMenuOnSelect={true}
              value={null}
              onChange={(o) => {
                addActivity({
                  active: false,
                  activity: o.value,
                  description: "No description set yet",
                  providedEquipment: "None",
                  trainer: false,
                });
              }}
              placeholder={"Add an room activity"}
              loadingMessage={() => "Loading activities..."}
              noOptionsMessage={() => "There are no activities yet"}
            />
          </Form.Group>
        </Row>

        <Row>
          <button type="submit" className='bg-accent-primary-hoverable w-100'>
            Save Changes
          </button>
        </Row>
      </Form>
    </Container>
  );
};

export default observer(RoomForm);
export type { RoomFormProperties };