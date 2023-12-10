import React from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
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

    state = {
        isLoading: true
    }

    public constructor(props: IReservationProps) {
        super(props);
        this.reservationStore = this.props.reservationStore;
        this.roomStore = this.props.roomStore;
        this.isAdmin = true;
        this.setup()
    }

    public async setup(){
        this.roomStore.init()
        await this.reservationStore.load()
        this.setState({isLoading: false})
    }

    onCancel(e: { target: { value: any; }; }){

    }

    onDelete = (event: { target: { id: any; }; }) =>{
        this.reservationStore.deleteReservation(Number(event.target.id))
        window.location.reload();
    }

    public render() {
        const values = this.reservationStore.reservations;
        return(<>
            <header>
                <h1>All reservations</h1>
            </header>
            
            {(this.props.reservationStore.loading && (
                <div className='d-flex w-75 justify-content-center align-items-center'>
                <h1>Loading...</h1>
            </div>
            )) || (
                    <div className="flexContainer" key={0}>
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
                                                                <option value={index} key={index}>{room.name}</option>
                                                                );
                                                        })}
                                                </>
                                                :
                                                <div className="text-center" key={1}>
                                                    <div className="spinner-border" role="status">
                                                        <span className="visually-hidden">Loading...</span>
                                                    </div>
                                                </div>
                                                }
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>
                        {values.map((reservation, index) => {
                            return (
                                <Row key={index}>
                                <div className="card" id="card" key={index}>
                                    <div className="card-body">
                                        <Container>
                                            <Row>
                                                <Col>
                                                    <b>Room:</b> {this.roomStore.rooms.find((element) => element.id == reservation.roomId).name}
                                                </Col>
                                                <Col>
                                                    <b>Date:</b> {reservation.start.getMonth()} - {reservation.end.getDate()}
                                                </Col>
                                                <Col>
                                                    <b>Time:</b> {reservation.start.getHours() + 2}:00 - {reservation.end.getHours() + 2}:00
                                                </Col>
                                            </Row>
                                        {this.isAdmin ?
                                        <>
                                        <Row>
                                                <Col>
                                                    <Link to={`/page/reservation/${index}`}>
                                                    <Button variant="success">Edit</Button>
                                                    </Link>
                                                </Col>
                                                <Col>
                                                    <Button variant="danger">Cancel</Button>
                                                </Col>
                                                <Col>
                                                    <Button variant="danger" id={index.toString()} onClick={this.onDelete}>Delete</Button>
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
            )}
        </>);
    };
};

const delay = (ms: number) => new Promise(
    resolve => setTimeout(resolve, ms)
  );