import axios from 'axios';
import React, { useState } from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';

import { Checkbox, FormControlLabel } from '@mui/material';

import { TimeList } from '../components/reservation_subsystem/timeList';
import Reservation from '../models/Reservation';
import { Room } from '../models/room/Room';
import { IAuthContextStore } from '../stores/AuthContextStore';
import { ReservationStore } from '../stores/ReservationStore';
import { RoomStore } from '../stores/RoomStore';

export interface IRoomsProps {
    roomStore: RoomStore;
    reservationStore: ReservationStore;
    authContextStore: IAuthContextStore;
}

export class CreateReservation extends React.Component<IRoomsProps>{
    private roomStore: RoomStore;
    private reservationStore: ReservationStore;
    private selected : boolean[];
    private selectedCount: number;
    state = {
        name: "",
        count: "",
        request: "",
        date: "",
        price: 0,
        room: "",
        user: "",
        isLoading: true,
        isDisabled: false,
        displayError: false,
        displaySuccess: false,
        errorMessage: ""
    }

    public constructor(props: IRoomsProps) {
        super(props);
        this.roomStore = props.roomStore;
        this.reservationStore = props.reservationStore;
        this.selected = [false, false, false, false, false, false, false]
        this.selectedCount = 0;
        this.setup()
    }

    public async setup(){
        await this.roomStore.init()
        await this.reservationStore.load()
        await this.reservationStore.loadRatedRooms(this.props.authContextStore.getUser.id);
        await this.reservationStore.reloadTimes(new Date(), this.reservationStore.ratedRooms[0].room.id)
        this.setState({date: new Date().toISOString().substring(0, 10)});
        this.setState({room: this.reservationStore.ratedRooms[0].room.id.toString()});
        this.setState({user: this.props.authContextStore.getUser.id.toString()});
        this.setState({isLoading: false})
    }

    public async reloadTimes(roomId: number, date: Date){
        this.setState({loading: true})
        await this.reservationStore.reloadTimes(date, roomId)
        this.setState({loading: false})
    }

    
    onSubmit = (event: { preventDefault: () => void; }) => {
        event.preventDefault()
        var response = this.reservationStore.CreateReservation(this.state, this.selected)

        response.then(data => {
            if(data == "Ok"){
                this.setState({displayError: false}); 
                this.setState({isDisabled: true});
                this.setState({displaySuccess: true});
            }
            else if(data == "500" || data == "400"){
                this.setState({errorMessage: "There was a server error processing your request"});
                this.setState({displayError: true});  
            }
            else{
                this.setState({errorMessage: data});
                this.setState({displayError: true});  
            }
        })
    }
    
    handleInput = (e: { target: { name: any; value: any; }; }) => {
        this.setState({ [e.target.name]: e.target.value })
        if(e.target.name == "count"){
            let newPrice = this.selectedCount * this.reservationStore.ratedRooms.find(r => r.room.id == Number(this.state["room"])).room.personPrice * Number(e.target.value)
            this.setState({price: newPrice})
        }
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
        let newPrice = this.selectedCount * this.reservationStore.ratedRooms.find(r => r.room.id == Number(this.state["room"])).room.personPrice * Number(this.state["count"])
        this.setState({price: newPrice})
    }

    handleSelectInput = (e) => {
        this.selected[Number(e.target.name)] = e.target.checked;
        
        if(e.target.checked) {
            this.selectedCount = this.selectedCount + 1;
        }
        else {
            this.selectedCount = this.selectedCount - 1;
        }
        let newPrice = this.selectedCount * this.reservationStore.ratedRooms.find(r => r.room.id == Number(this.state["room"])).room.personPrice * Number(this.state["count"])
        this.setState({price: newPrice})
    }

    public render(){
        let hourOffset = 8;
        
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
                        <Col>
                        <Form.Label>Requests</Form.Label>
                        <Form.Control as="textarea" name="request" placeholder="Enter requests" onChange={this.handleInput} />
                        </Col>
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
                                {this.reservationStore.ratedRooms.map((item, index) => {
                                     return (
                                            <option value={item.room.id} key={index}>{item.room.name}</option>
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
                        <Col>
                            <div className="card" id="card">
                            <h5 className="card-title"><b>Room name: </b>{this.reservationStore.ratedRooms.find(r => r.room.id == Number(this.state["room"])).room.name}</h5>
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
                            </Col>
                    </Row>
                    <Row>
                    {this.state["displayError"] ?
                        <>
                               <h3 style={{color: 'red'}}><center>{this.state["errorMessage"]}</center></h3> 
                        </>
                        :
                        <></>
                    }
                    {this.state["displaySuccess"] ?
                        <>
                               <h3 style={{color: 'green'}}><center>Created succesfully</center></h3> 
                        </>
                        :
                        <></>
                    }
                    </Row>
                    <Row>
                        <Button variant="primary" size="lg" disabled={this.state["isDisabled"]} onClick={this.onSubmit}>
                            Create
                        </Button>
                    </Row>
                    <Row>
                        <Col>
                            <h3>Price: {this.state["price"]} eur.</h3>
                        </Col>
                    </Row>
                </Container>
                )}
            </>
        )
    }
}