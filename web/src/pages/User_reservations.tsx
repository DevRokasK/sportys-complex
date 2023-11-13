import Reservation from '../models/Reservation';
import { ReservationStore } from "../stores/ReservationStore";
import { action } from "mobx";
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

export interface IReservationProps {
    store: ReservationStore;
}

export class UserReservations extends React.Component<IReservationProps> {
    private reservationStore: ReservationStore;

    public constructor(props: IReservationProps) {
        super(props);
        this.reservationStore = props.store;

        this.reservationStore.init();
    }


    public render() {

        return (<>
            <header>
                <h1>Your reservations</h1>
            </header>

            {!this.reservationStore.loading ?
                <div className="flexContainer">
                    <Container>
                        {this.reservationStore.reservations.map((reservation, index) => {
                            return (
                                <Row key={index}>
                                    <div className="card" id="card" key={index} >
                                        <div className="card-body" key={index}>
                                            <Container>
                                                <Row>
                                                    <Col>
                                                        <b>Date:</b> {reservation.start.getMonth()} - {reservation.start.getDate()}
                                                    </Col>
                                                    <Col>
                                                        <b>Time:</b> {reservation.start.getHours()}:{reservation.start.getMinutes()} - {reservation.end.getHours()}:{reservation.end.getMinutes()}
                                                    </Col>
                                                </Row>
                                                <Row>
                                                    <Col>
                                                        <b>Room:</b> {reservation.room}
                                                    </Col>
                                                    <Col>
                                                        <b>Price:</b> {reservation.price}
                                                    </Col>
                                                </Row>
                                                <Row>
                                                    <Col>
                                                        <Link to={`/page/reservation/${index}`}>
                                                            <Button variant="success">Edit</Button>
                                                        </Link>
                                                    </Col>
                                                    <Col>
                                                        <Button variant="danger">Cancel</Button>
                                                    </Col>
                                                </Row>
                                            </Container>
                                        </div>
                                    </div>
                                </Row>
                            );
                        })}
                    </Container>
                </div>
                :
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            }

        </>);
    };
};
