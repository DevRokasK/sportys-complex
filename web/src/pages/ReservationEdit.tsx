import React from "react";
import { ReservationStore } from "../stores/ReservationStore";
import { Col, Container, Form, Row } from "react-bootstrap";
import { TimeList } from "../components/reservation_subsystem/timeList";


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
                <h1>Edit reservation</h1>
            </header>
            <Container>
                <Row>
                    <Col xs={9}>
                        <Form.Label>Name of the reservation</Form.Label>
                        <Form.Control type="text" placeholder="Enter the name" defaultValue={reservation.name}/>
                    </Col>
                    <Col>
                        <Form.Label>Person count</Form.Label>
                        <Form.Control type="text" placeholder="Enter how many people" defaultValue={reservation.personCnt}/>
                    </Col>
                </Row>
                <Row>
                    <Form.Label>Requests</Form.Label>
                    <Form.Control as="textarea" aria-label="With textarea" placeholder="Enter requests" defaultValue={reservation.request}/>
                </Row>
                <Row>
                    <div className="card" id="card">
                        <h5 className="card-title"><b>Room name: </b>{reservation.room}</h5>
                        <TimeList/>
                    </div>
                </Row>
            </Container>
            </>
        );
    }
}