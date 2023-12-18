import React from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';

import { ReservationStore } from '../stores/ReservationStore';
import RoomStore from '../stores/RoomStore';
import { Checkbox, FormControlLabel } from '@mui/material';
import Reservation from '../models/Reservation';
import { IAuthContextStore } from '../stores/AuthContextStore';

export interface IReservationProps {
    reservationStore: ReservationStore;
    roomStore: RoomStore;
    authContextStore: IAuthContextStore;
}

export class ReservationEdit extends React.Component<IReservationProps>{
    private roomStore: RoomStore;
    private reservationStore: ReservationStore;
    private id: number;
    private reservation: Reservation;
    private isAdmin : boolean;

    state = {
        name: "",
        count: "",
        request: "",
        price: 0,
        isLoading: true,
        isDisabled: false,
        isEdited: false,
        displayError: false,
        displaySuccess: false,
        errorMessage: ""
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
        this.reservation = this.reservationStore.reservations.find(r => r.id == this.id);
        await this.reservationStore.reloadTimes(this.reservation.start, this.reservation.roomId)
        await this.reservationStore.reloadSelected(this.reservation.id)
        this.isAdmin = this.props.authContextStore.isAdmin
        this.setState({name: this.reservation.name})
        this.setState({request: this.reservation.request})
        this.setState({count: this.reservation.personCount})
        this.setState({price: this.reservationStore.selectedCount * this.roomStore.rooms.find(r => r.id == this.reservation.roomId).personPrice * this.reservation.personCount})
        this.setState({isLoading: false})
    }

    handleInput = (e: { target: { name: any; value: any; }; }) => {
        this.setState({isEdited: true})
        this.setState({ [e.target.name]: e.target.value })
        if(e.target.name == "count"){
            let newPrice = this.reservationStore.selectedCount * this.roomStore.rooms.find(r => r.id == this.reservation.roomId).personPrice * Number(e.target.value)
            this.setState({price: newPrice})
        }
    }

    handleSelectInput = (e) => {
        this.setState({isEdited: true})
        this.reservationStore.selected[Number(e.target.name)] = e.target.checked;
        
        if(e.target.checked) {
            this.reservationStore.selectedCount = this.reservationStore.selectedCount + 1;
        }
        else {
            this.reservationStore.selectedCount = this.reservationStore.selectedCount - 1;
        }
        let newPrice = this.reservationStore.selectedCount * this.roomStore.rooms.find(r => r.id == this.reservation.roomId).personPrice * Number(this.state["count"])
        this.setState({price: newPrice})
    }

    onSubmit = (event: { preventDefault: () => void; }) => {
        event.preventDefault()
        if(this.state["isEdited"])
        {
            var response = this.reservationStore.UpdateReservation(this.state, this.reservation.id, this.isAdmin)

            response.then(data => {
                console.log(data);
                if(data == "Ok"){
                    this.setState({displayError: false}); 
                    this.setState({isDisabled: true});
                    this.setState({displaySuccess: true});
                }
                else if(data == "500"){
                    this.setState({errorMessage: "There was a server error processing your request"});
                    this.setState({displayError: true});  
                }
                else{
                    this.setState({errorMessage: data});
                    this.setState({displayError: true});  
                }
            })
        }
        else{
             this.setState({errorMessage: "You did not do any changes"});
             this.setState({displayError: true});  
        }
    }

    public render(){
        const hourOffset = 8;

        return (
            <>
                <header>
                <h1>Edit reservation</h1>
            </header>

            {(this.state["isLoading"] && (
                <div className='d-flex w-75 justify-content-center align-items-center'>
                <h1>Loading...</h1>
            </div>
            )) || (
            <Container>
                <Row>
                    <Col xs={9}>
                        <Form.Label>Name of the reservation</Form.Label>
                        <Form.Control type="text" name="name" placeholder="Enter the name" defaultValue={this.reservation.name} onChange={this.handleInput}/>
                    </Col>
                    <Col>
                        <Form.Label>Person count</Form.Label>
                        <Form.Control type="text" name="count" placeholder="Enter how many people" defaultValue={this.reservation.personCount} onChange={this.handleInput}/>
                    </Col>
                </Row>
                <Row>
                    <Form.Label>Requests</Form.Label>
                    <Form.Control as="textarea" name="request" aria-label="With textarea" placeholder="Enter requests" defaultValue={this.reservation.request} onChange={this.handleInput}/>
                </Row>
                <Row>
                    <div className="card" id="card">
                        <h5 className="card-title"><b>Room name: </b>{this.roomStore.rooms.find((element) => element.id == this.reservation.roomId).name}</h5>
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
                        <Row>
                    </Row>
                    </div>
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
                               <h3 style={{color: 'green'}}><center>Updated succesfully</center></h3> 
                        </>
                        :
                        <></>
                    }
                </Row>
                <Row>
                    <Button variant="primary" size="lg" disabled={this.state["isDisabled"]} onClick={this.onSubmit}>
                        Submit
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
        );
    }
}