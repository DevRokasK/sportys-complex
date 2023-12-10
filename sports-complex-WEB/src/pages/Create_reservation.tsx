import React from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';

import { TimeList } from '../components/reservation_subsystem/timeList';
import { RoomStore } from '../stores/RoomStore';
import axios from 'axios'
import { useState } from 'react'
import { Checkbox, FormControlLabel } from '@mui/material';
import { Room } from '../models/Room';
import Reservation from '../models/Reservation';
import { ReservationStore } from '../stores/ReservationStore';
import { IAuthContextStore } from '../stores/AuthContextStore';
import { date } from 'zod';

export interface IRoomsProps {
    roomStore: RoomStore;
    reservationStore: ReservationStore;
    authContextStore: IAuthContextStore;
}

export class CreateReservation extends React.Component<IRoomsProps>{
    private roomStore: RoomStore;
    private reservationStore: ReservationStore;
    private selected : boolean[];
    state = {
        name: "",
        count: "",
        request: "",
        date: "",
        room: "1",
        user: "1",
        isLoading: true,
        isDisabled: false
    }

    public constructor(props: IRoomsProps) {
        super(props);
        this.roomStore = props.roomStore;
        this.reservationStore = props.reservationStore;
        this.selected = [false, false, false, false, false, false, false]
        this.setup()
    }

    public async setup(){
        await this.roomStore.init()
        await this.reservationStore.load()
        await this.reservationStore.reloadTimes(new Date(), this.roomStore.rooms[0].id)
        this.state = {
            name: "",
            count: "",
            request: "",
            date: new Date().toISOString().substring(0, 10),
            room: this.roomStore.rooms[0].id.toString(),
            user: this.props.authContextStore.getUser.id.toString(),
            isLoading: true,
            isDisabled: false
        }
        this.setState({isLoading: false})
    }

    public async reloadTimes(roomId: number, date: Date){
        await this.reservationStore.reloadTimes(date, roomId)
        this.setState({loading: false})
    }

    

    onSubmit = (event: { preventDefault: () => void; }) => {
        event.preventDefault()
        var response = this.reservationStore.CreateReservation(this.state, this.selected)
        this.setState({isDisabled: true})
    }

    handleInput = (e: { target: { name: any; value: any; }; }) => {
        this.setState({ [e.target.name]: e.target.value })
    }

    handleDateChange = (e: { target: { name: any; value: any; }; }) => {
        this.setState({loading: true})
        this.setState({ [e.target.name]: e.target.value })
        this.reloadTimes(Number(this.state["room"]), new Date(e.target.value))
    }

    handleRoomChange = (e: { target: { name: any; value: any; }; }) => {
        this.setState({loading: true})
        this.setState({ [e.target.name]: e.target.value })
        this.reloadTimes(Number(e.target.value), new Date(this.state["date"]))
    }

    handleSelectInput = (e) => {
        this.selected[Number(e.target.name)] = e.target.checked;
        console.log(this.selected)
    }

    public render(){
        let hourOffset = 8;

        let currRoom: Room;

        this.roomStore.rooms.forEach((element) =>{
        if(element.id == Number(this.state["room"])){
            currRoom = element;
        }
        })
        
        
        return (
            <>
                <header>
                    <h1>Create a reservation</h1>
                </header>
                {(this.state["isLoading"] && (
                    <div className='d-flex w-75 justify-content-center align-items-center'>
                    <h1>Loading...</h1>
                </div>
                )) || (
                <Container>
                    <Form>
                    <Row>
                        <Col xs={9}>
                            <Form.Label>Name of the reservation</Form.Label>
                            <Form.Control type="text" name="name" placeholder="Enter the name" onChange={this.handleInput} />
                        </Col>
                        <Col>
                            <Form.Label>Person count</Form.Label>
                            <Form.Control type="text" name="count" placeholder="Enter how many people" onChange={this.handleInput}/>
                        </Col>
                    </Row>
                    <Row>
                        <Form.Label>Requests</Form.Label>
                        <Form.Control as="textarea" name="request" aria-label="With textarea" placeholder="Enter requests" onChange={this.handleInput} />
                    </Row>
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Choose a day</Form.Label>
                                <Form.Control type="date" name="date" defaultValue={new Date().toISOString().substring(0, 10)} onChange={this.handleDateChange}/>
                            </Form.Group>
                        </Col>
                        <Col>
                            <Form.Label>Choose a room</Form.Label>
                            <Form.Select aria-label="Default select example" name="room" onChange={this.handleRoomChange}>
                                {!this.roomStore.loading ?
                                <>
                                {this.roomStore.rooms.map((room, index) => {
                                     return (
                                            <option value={room.id} key={index}>{room.name}</option>
                                        );
                                    })}
                                </>
                                :
                                <></>
                                }
                            </Form.Select>
                        </Col>
                    </Row>
                    </Form>
                    <Row><h4 style={{marginTop:"20px"}}>Choose a room and time</h4></Row>
                    <Row>
                            <div className="card" id="card">
                            <h5 className="card-title"><b>Room name: </b>{currRoom.name}</h5>
                            <Row>
                                {this.reservationStore.occupied.map((status, i) =>{
                                    return(
                                        <Col key={i}>
                                        <FormControlLabel
                                            value="top"
                                            control={<Checkbox />}
                                            label={`${(i * 2) + hourOffset}:00 - ${(i * 2) + hourOffset + 2}:00 `}
                                            disabled={status}
                                            name={i.toString()}
                                            labelPlacement="top"
                                            onChange={this.handleSelectInput}
                                        />
                                    </Col>
                                    )
                                })}
                            </Row>
                            </div>
                    </Row>
                    <Row>
                        <Button variant="primary" size="lg" disabled={this.state["isDisabled"]} onClick={this.onSubmit}>
                            Create
                        </Button>
                    </Row>
                </Container>
                )}
            </>
        )
    }
}