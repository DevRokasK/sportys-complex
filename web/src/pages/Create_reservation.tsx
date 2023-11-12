import React from 'react';
import { Form, Container, Row, Col } from 'react-bootstrap';
import { RoomStore } from '../stores/RoomStore';

export interface IRoomsProps {
    store: RoomStore;
}

export class CreateReservation extends React.Component<IRoomsProps>{
    private roomStore: RoomStore;

    public constructor(props: IRoomsProps) {
        super(props);
        this.roomStore = props.store;

        this.roomStore.init();
    }

    public render(){
        return (
            <>
                <header>
                    <h1>Rezervacijos kūrimas</h1>
                </header>
                <Container>
                    <Row>
                        <Col xs={9}>
                            <Form.Label>Rezervacijos pavadinimas</Form.Label>
                            <Form.Control type="text" placeholder="Įveskite rezervacijos pavadinimą" />
                        </Col>
                        <Col>
                            <Form.Label>Asmenų skaičius</Form.Label>
                            <Form.Control type="text" placeholder="Įveskite asmenų skaičių" />
                        </Col>
                    </Row>
                    <Row>
                        <Form.Label>Pageidavimai</Form.Label>
                        <Form.Control as="textarea" aria-label="With textarea" placeholder="Įveskite pageidavimus" />
                    </Row>
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Pasirinkite dieną</Form.Label>
                                <Form.Control type="date" />
                            </Form.Group>
                        </Col>
                        <Col>
                            <Form.Label>Pasirinkite patalpą</Form.Label>
                            <Form.Select aria-label="Default select example">
                                <option></option>
                                {!this.roomStore.loading ?
                                <>
                                {this.roomStore.rooms.map((room, index) => {
                                     return (
                                            <option value={index}>{room.name}</option>
                                        );
                                    })}
                                </>
                                :
                                <div className="text-center">
                                    <div className="spinner-border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                                }
                            </Form.Select>
                        </Col>
                    </Row>
                    <Row>
                    </Row>
                </Container>
            </>
        )
    }
}