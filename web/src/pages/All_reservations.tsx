import React from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ReservationStore } from '../stores/ReservationStore';
import { RoomStore } from '../stores/RoomStore';

export interface IReservationProps {
    reservationStore: ReservationStore;
    roomStore: RoomStore
}

export class AllReservations extends React.Component<IReservationProps> {
    private reservationStore: ReservationStore;
    private roomStore: RoomStore;
    private isAdmin : boolean;

    public constructor(props: IReservationProps) {
        super(props);
        this.reservationStore = props.reservationStore;
        this.roomStore = props.roomStore;
        this.isAdmin = true;
        this.reservationStore.init();
        this.roomStore.init();
    }
    
    
    public render() {
        return(<>
            <header>
                <h1>All reservations</h1>
            </header>
            
            {!this.reservationStore.loading ?
                    <div className="flexContainer">
                        <Container>
                            <Row>
                                <Col>
                                    <Form.Group>
                                        <Form.Label>Choose a day</Form.Label>
                                        <Form.Control type="date" defaultValue={new Date().toISOString().substring(0, 10)}/>
                                    </Form.Group>
                                </Col>
                                <Col>
                                    <Form.Group>
                                        <Form.Label>Choose a room</Form.Label>
                                            <Form.Select aria-label="Default select example">
                                                <option value="-1"></option>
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
                                    </Form.Group>
                                </Col>
                            </Row>
                        {this.reservationStore.reservations.map((reservation, index) => {
                            return (
                                <Row>
                                <div className="card" id="card" key={index}>
                                    <div className="card-body">
                                        <Container>
                                            <Row>
                                                <Col>
                                                    <b>Room:</b> {reservation.room}
                                                </Col>
                                                <Col>
                                                    <b>Date:</b> {reservation.start.getMonth()} - {reservation.start.getDate()}
                                                </Col>
                                                <Col>
                                                    <b>Time:</b> {reservation.start.getHours()}:{reservation.start.getMinutes()} - {reservation.end.getHours()}:{reservation.end.getMinutes()}
                                                </Col>
                                            </Row>
                                        {this.isAdmin ?
                                        <>
                                        <Row>
                                                <Col>
                                                    <Link to={`/page/reservation/${index}`}>
                                                    <button type="button" className="btn btn-primary">Edit</button>
                                                    </Link>
                                                </Col>
                                                <Col>
                                                    <button type="button" className="btn btn-danger">Cancel</button>
                                                </Col>
                                                <Col>
                                                    <button type="button" className="btn btn-danger">Delete</button>
                                                </Col>
                                            </Row>
                                        </>
                                        :
                                        <></>
                                        }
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
