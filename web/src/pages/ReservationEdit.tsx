import React from "react";
import { ReservationStore } from "../stores/ReservationStore";
import { Col, Container, Form, Row } from "react-bootstrap";


export interface IReservationProps {
    store: ReservationStore;
}

export class ReservationEdit extends React.Component<IReservationProps>{

    public render(){
        const url = window.location.pathname.split("/")
        const id = +url[url.length - 1];
        const reservation = this.props.store.reservations[id];

        return (
            <>
                <header>
                <h1>Rezervacijos kūrimas</h1>
            </header>
            <Container>
                <Row>
                    <Col xs={9}>
                        <Form.Label>Rezervacijos pavadinimas</Form.Label>
                        <Form.Control type="text" placeholder="Įveskite rezervacijos pavadinimą" defaultValue={reservation.name}/>
                    </Col>
                    <Col>
                        <Form.Label>Asmenų skaičius</Form.Label>
                        <Form.Control type="text" placeholder="Įveskite asmenų skaičių" defaultValue={reservation.personCnt}/>
                    </Col>
                </Row>
                <Row>
                    <Form.Label>Pageidavimai</Form.Label>
                    <Form.Control as="textarea" aria-label="With textarea" placeholder="Įveskite pageidavimus" defaultValue={reservation.request}/>
                </Row>
                <Row>
                    <Form.Group>
                        <Form.Label>Pasirinkite dieną</Form.Label>
                        <Form.Control type="date" defaultValue={reservation.name}/>
                    </Form.Group>
                </Row>
            </Container>
            </>
        );
    }
}