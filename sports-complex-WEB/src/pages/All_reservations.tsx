import React from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ReservationStore } from '../stores/ReservationStore';
import { RoomStore } from '../stores/RoomStore';
import { IAuthContextStore } from '../stores/AuthContextStore';
import { Dialog, DialogActions, DialogContent } from '@mui/material';

export interface IReservationProps {
    reservationStore: ReservationStore;
    roomStore: RoomStore
    authContextStore: IAuthContextStore;
}

export class AllReservations extends React.Component<IReservationProps> {
    private reservationStore: ReservationStore;
    private roomStore: RoomStore;
    private isAdmin : boolean;

    state = {
        approveCancel: false,
        selectedCancel: "",
        approveDelete: false,
        selectedRoom: -1,
        selectedDelete: "",
        isLoading: true
    }

    public constructor(props: IReservationProps) {
        super(props);
        this.reservationStore = this.props.reservationStore;
        this.roomStore = this.props.roomStore;
        this.isAdmin = false;
        this.setup()
    }

    public async setup(){
        await this.roomStore.init()
        await this.reservationStore.load()
        this.isAdmin = this.props.authContextStore.isAdmin
        this.setState({isLoading: false})
    }


    handleRoomChange = (e: { target: { value: any; }; }) => {
        this.setState({ selectedRoom: Number(e.target.value) })
    }

    handelCancel = (e) =>{
        this.setState({selectedCancel: e.target.id})
        this.setState({approveCancel: true})
    }

    handleCancelClose = () =>{
        this.setState({approveCancel: false})
    }

    handleCancelApprove =() => {

    }

    handleDelete = (e) =>{
        this.setState({selectedDelete: e.target.id})
        this.setState({approveDelete: true})
    }

    handleDeleteClose = () =>{
        this.setState({approveDelete: false})
    }

    handleDeleteApprove = () =>{
        this.reservationStore.deleteReservation(Number(this.state["selectedDelete"]))
        window.location.reload();
    }

    public render() {
        const values = this.reservationStore.reservations;
        return(<>
            <header>
                <h1>All reservations</h1>
            </header>
            
            {((this.props.reservationStore.loading || this.props.roomStore.loading) && (
                <div className='d-flex w-75 justify-content-center align-items-center'>
                <h1>Loading...</h1>
            </div>
            )) || (
                    <div className="flexContainer" key={0}>
                        <Container>
                            <Row>
                                <Col>
                                    <Form.Group>
                                        <Form.Label>Choose a room</Form.Label>
                                            <Form.Select aria-label="Default select example" onChange={this.handleRoomChange}>
                                                <option value="-1"></option>
                                                {!this.roomStore.loading ?
                                                    <>
                                                        {this.roomStore.rooms.map((room, index) => {
                                                            return (
                                                                <option value={room.id} key={index}>{room.name}</option>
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
                                <>
                                {( (this.state["selectedRoom"] == -1 || this.state["selectedRoom"] == reservation.roomId) &&
                                (
                                <Row key={index}>
                                <div className="card" id="card" key={index}>
                                    <div className="card-body">
                                        <Container>
                                            <Row>
                                                <Col>
                                                    <b>Room:</b> {this.roomStore.rooms.find((element) => element.id == reservation.roomId).name}
                                                </Col>
                                                <Col>
                                                    <b>Date:</b> {reservation.start.getMonth() + 1} - {reservation.end.getDate()}
                                                </Col>
                                                <Col>
                                                    <b>Time:</b> {reservation.start.getHours() + 2}:00 - {reservation.end.getHours() + 2}:00
                                                </Col>
                                            </Row>
                                        {this.isAdmin ?
                                        <>
                                        <Row>
                                                <Col>
                                                    <Link to={`/page/reservation/${reservation.id}`}>
                                                    <Button variant="success">Edit</Button>
                                                    </Link>
                                                </Col>
                                                <Col>
                                                    <Button id={reservation.id.toString()} variant="danger" onClick={this.handelCancel}>Cancel</Button>
                                                </Col>
                                                <Col>
                                                    <Button variant="danger" id={reservation.id.toString()} onClick={this.handleDelete}>Delete</Button>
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
                                ))}
                                </>
                            );
                        })}
                        </Container>
                    </div>
            )}
            {( this.state["approveCancel"] ) && (
                <Dialog open={this.state["approveCancel"]} onClose={this.handleCancelClose}>
                <DialogContent>
                    <div className='alert alert-danger' role='alert'>
                        Are you sure you want to cancel?
                    </div>
                    </DialogContent>
                    <DialogActions>
                        <Button variant="danger" onClick={this.handleCancelApprove}>Yes</Button>
                        <Button variant="danger" onClick={this.handleCancelClose}>No</Button>
                    </DialogActions>
                </Dialog>
            )}

            {( this.state["approveDelete"] ) && (
                <Dialog open={this.state["approveDelete"]} onClose={this.handleDeleteClose}>
                <DialogContent>
                    <div className='alert alert-danger' role='alert'>
                        Are you sure you want to delete?
                    </div>
                    </DialogContent>
                    <DialogActions>
                        <Button variant="danger" onClick={this.handleDeleteApprove}>Yes</Button>
                        <Button variant="danger" onClick={this.handleDeleteClose}>No</Button>
                    </DialogActions>
                </Dialog>
            )}
        </>);
        
    };
};