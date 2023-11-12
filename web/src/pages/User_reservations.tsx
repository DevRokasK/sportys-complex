import Reservation from '../models/Reservation';
import { ReservationStore } from "../stores/ReservationStore";
import { action } from "mobx";
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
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

        return(<>
            <header>
                <h1>Jūsų rezervacijos</h1>
            </header>
            
            {!this.reservationStore.loading ?
                    <div className="flexContainer">
                        <Container>
                        {this.reservationStore.reservations.map((reservation, index) => {
                            return (
                                <Row>
                                <div className="card" id="card" key={index}>
                                    <div className="card-body">
                                        <Container>
                                            <Row>
                                                <Col>
                                                    <b>Data:</b> {reservation.start.getMonth()} - {reservation.start.getDate()}
                                                </Col>
                                                <Col>
                                                    <b>Laikas:</b> {reservation.start.getHours()}:{reservation.start.getMinutes()} - {reservation.end.getHours()}:{reservation.end.getMinutes()}
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col>
                                                    <b>Patalpa:</b> {reservation.room}
                                                </Col>
                                                <Col>
                                                    <b>Kaina:</b> {reservation.price}
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col>
                                                    <Link to={`/page/reservation/${index}`}>
                                                    <button type="button" className="btn btn-primary">Redaguoti</button>
                                                    </Link>
                                                </Col>
                                                <Col>
                                                    <button type="button" className="btn btn-danger">Atšaukti</button>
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

const reservationOne: Reservation = new Reservation({
    id: 1,
    start: new Date(),
    end: new Date(),
    personCnt: 4,
    price: 10.5,
    status: "patvirtinta",
    request: "Šalto alaus",
    room: "Krepšinio aikštelė 1"
});

const reservationTwo: Reservation = new Reservation({
    id: 2,
    start: new Date(),
    end: new Date(),
    personCnt: 2,
    price: 20,
    status: "patvirtinta",
    request: "Gerų emocijų",
    room: "Teniso aikštelė 1"
});
