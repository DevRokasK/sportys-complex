import React from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { ReservationStore } from '../stores/ReservationStore';
import { IAuthContextStore } from '../stores/AuthContextStore';
import RoomStore from '../stores/RoomStore';
import { Dialog, DialogActions, DialogContent } from '@mui/material';

export interface IReservationProps {
    store: ReservationStore;
    roomStore: RoomStore
    authContextStore: IAuthContextStore;
}

export class UserReservations extends React.Component<IReservationProps> {
    private reservationStore: ReservationStore;
    private roomStore: RoomStore;
    state = {
        approveCancel: false,
        selectedCancel: "",
        showCancelError: false,
        cancelError: "",
        isLoading: true
    }

    public constructor(props: IReservationProps) {
        super(props);
        this.reservationStore = props.store;
        this.roomStore = props.roomStore;
        this.setup()
    }

    public async setup(){
        await this.roomStore.init()
        await this.reservationStore.loadUsers(this.props.authContextStore.getUser.id)
        this.setState({isLoading: false})
    }

    handelCancel = (e) =>{
        this.setState({selectedCancel: e.target.id})
        this.setState({approveCancel: true})
    }

    handleCancelClose = () =>{
        this.setState({approveCancel: false})
        this.setState({showCancelError: false})
    }

    handleCancelApprove = () => {
        let response = this.reservationStore.cancelReservation(Number(this.state["selectedCancel"]))
        response.then(resp =>{
            if(resp == "time"){
                this.setState({cancelError: "You cannot cancel, because left to reservation start is less than 2 hours"});
                this.setState({showCancelError: true})
            }
            else if (resp != "Ok"){
                this.setState({cancelError: "An error happend processing your request"})
                this.setState({showCancelError: true})
            }
            else{
                window.location.reload();
            }
        })
    }

    public render() {

        return (<>
            <header>
                <h1>Your reservations</h1>
            </header>

            {!this.reservationStore.loading && !this.roomStore.loading ?
                <div className="flexContainer">
                    <Container>
                        {this.reservationStore.reservations.map((reservation, index) => {
                            return (
                                <>
                                {( reservation.statusId == 2) && (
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
                                                        <Button variant="danger" id={reservation.id.toString()} onClick={this.handelCancel}>Cancel</Button>
                                                    </Col>
                                                </Row>
                                            </Container>
                                        </div>
                                    </div>
                                </Row>
                                )}
                                </>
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
            {( this.state["approveCancel"] ) && (
                <Dialog open={this.state["approveCancel"]} onClose={this.handleCancelClose}>
                <DialogContent>
                    <div className='alert alert-danger' role='alert'>
                        { this.state["showCancelError"] ? 
                            <>
                                {this.state["cancelError"]}
                            </>
                            :
                            <>
                                Are you sure you want to cancel?
                            </>
                        }
                    </div>
                    </DialogContent>
                    <DialogActions>
                        { this.state["showCancelError"] ? 
                            <></>
                            :
                            <>
                                <Button variant="danger" onClick={this.handleCancelApprove}>Yes</Button>
                                <Button variant="danger" onClick={this.handleCancelClose}>No</Button>
                            </>
                        }
                    </DialogActions>
                </Dialog>
            )}
        </>);
    };
};
