import React from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { ReservationStore } from '../stores/ReservationStore';
import { IAuthContextStore } from '../stores/AuthContextStore';
import RoomStore from '../stores/RoomStore';

export interface IReservationProps {
    store: ReservationStore;
    roomStore: RoomStore
    authContextStore: IAuthContextStore;
}

export class UserReservations extends React.Component<IReservationProps> {
    private reservationStore: ReservationStore;
    private roomStore: RoomStore;
    state = {
        isLoading: true
    }

    public constructor(props: IReservationProps) {
        super(props);
        this.reservationStore = props.store;
        this.roomStore = props.roomStore;
        this.setup()
    }

    public async setup(){
        this.roomStore.init()
        await this.reservationStore.loadUsers(this.props.authContextStore.getUser.id)
        this.setState({isLoading: false})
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
                                                        <b>Date:</b> {reservation.start.getMonth()} - {reservation.end.getDate()}
                                                    </Col>
                                                    <Col>
                                                        <b>Time:</b> {reservation.start.getHours() + 2}:00 - {reservation.end.getHours() + 2}:00
                                                    </Col>
                                                </Row>
                                                <Row>
                                                    <Col>
                                                        <b>Room:</b> {this.roomStore.rooms.find((element) => element.id == reservation.roomId).name}
                                                    </Col>
                                                    <Col>
                                                        <b>Price:</b> {reservation.price}
                                                    </Col>
                                                </Row>
                                                <Row>
                                                    <Col>
                                                        <Link to={`/page/reservation/${reservation.id}`}>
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
