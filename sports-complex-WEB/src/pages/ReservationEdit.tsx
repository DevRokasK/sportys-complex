import React from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';

import { TimeList } from '../components/reservation_subsystem/timeList';
import { ReservationStore } from '../stores/ReservationStore';
import RoomStore from '../stores/RoomStore';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface IReservationProps {
    reservationStore: ReservationStore;
    roomStore: RoomStore;
}

export class ReservationEdit extends React.Component<IReservationProps>{
    private roomStore: RoomStore;
    private reservationStore: ReservationStore;
    private id: number;

    state = {
        name: "",
        count: "",
        request: "",
        date: "",
        room: "",
        user: "",
        isLoading: true,
        isDisabled: false
    }

    public constructor(props: IReservationProps) {
        super(props);
        this.roomStore = props.roomStore;
        this.reservationStore = props.reservationStore;
        const url = window.location.pathname.split("/")
        this.id = +url[url.length - 1];

        this.setup()
    }

    public async setup(){
        await this.roomStore.init()
        await this.reservationStore.load()
        await this.reservationStore.reloadTimes(this.reservationStore.reservations[this.id].start, this.reservationStore.reservations[this.id].roomId)
        await this.reservationStore.reloadSelected(this.reservationStore.reservations[this.id].id)
        console.log(this.reservationStore.selected)
        this.setState({isLoading: false})
    }


    handleSelectInput = (e) => {
        this.reservationStore.selected[Number(e.target.name)] = e.target.checked;
    }

    public render(){
        const url = window.location.pathname.split("/")
        const id = +url[url.length - 1];
        const reservation = this.reservationStore.reservations[id];
        const hourOffset = 8;
        return (
            <>
                <header>
                <h1>Edit reservation</h1>
            </header>

            {(this.props.reservationStore.loading && (
                <div className='d-flex w-75 justify-content-center align-items-center'>
                <h1>Loading...</h1>
            </div>
            )) || (
            <Container>
                <Row>
                    <Col xs={9}>
                        <Form.Label>Name of the reservation</Form.Label>
                        <Form.Control type="text" placeholder="Enter the name" defaultValue={reservation.name}/>
                    </Col>
                    <Col>
                        <Form.Label>Person count</Form.Label>
                        <Form.Control type="text" placeholder="Enter how many people" defaultValue={reservation.personCount}/>
                    </Col>
                </Row>
                <Row>
                    <Form.Label>Requests</Form.Label>
                    <Form.Control as="textarea" aria-label="With textarea" placeholder="Enter requests" defaultValue={reservation.request}/>
                </Row>
                <Row>
                    <div className="card" id="card">
                        <h5 className="card-title"><b>Room name: </b>{reservation.roomId}</h5>
                        <Row>
                        {!this.roomStore.loading ?
                        <>
                                {this.reservationStore.occupied.map((status, i) =>{
                                    return(
                                        <Col key={i}>
                                        <FormControlLabel
                                            
                                            value="top"
                                            control={<Checkbox defaultChecked={this.reservationStore.selected[i]}/>}
                                            label={`${(i * 2) + hourOffset}:00 - ${(i * 2) + hourOffset + 2}:00 `}
                                            disabled={status}
                                            name={i.toString()}
                                            labelPlacement="top"
                                            onChange={this.handleSelectInput}
                                        />
                                        </Col>
                                    )
                                })}
                            </>
                            :
                            <></>
                        }
                            </Row>
                    </div>
                </Row>
            </Container>
            )}
            </>
        );
    }
}