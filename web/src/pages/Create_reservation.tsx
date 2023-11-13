import React from 'react';
import { Form, Container, Row, Col, Button } from 'react-bootstrap';
import { RoomStore } from '../stores/RoomStore';
import { TimeList } from '../components/reservation_subsystem/timeList';

export interface IRoomsProps {
    store: RoomStore;
}

export class CreateReservation extends React.Component<IRoomsProps>{
    private roomStore: RoomStore;
    private isSelected : boolean;

    public constructor(props: IRoomsProps) {
        super(props);
        this.roomStore = props.store;
        this.isSelected = false;

        this.roomStore.init();
    }

    handleChange(event : any){
        this.isSelected = event.target.value == -1 ? false : true;
    }

    public render(){
        return (
            <>
                <header>
                    <h1>Rezervacijos kūrimas</h1>
                </header>
                <Container>
                    <Row>
                        <Col xs={9}>
                            <Form.Label>Rezervacijos pavadinimas</Form.Label>
                            <Form.Control type="text" placeholder="Įveskite rezervacijos pavadinimą" />
                        </Col>
                        <Col>
                            <Form.Label>Asmenų skaičius</Form.Label>
                            <Form.Control type="text" placeholder="Įveskite asmenų skaičių" />
                        </Col>
                    </Row>
                    <Row>
                        <Form.Label>Pageidavimai</Form.Label>
                        <Form.Control as="textarea" aria-label="With textarea" placeholder="Įveskite pageidavimus" />
                    </Row>
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Pasirinkite dieną</Form.Label>
                                <Form.Control type="date" defaultValue={new Date().toISOString().substring(0, 10)}/>
                            </Form.Group>
                        </Col>
                        <Col>
                            <Form.Label>Pasirinkite patalpą</Form.Label>
                            <Form.Select aria-label="Default select example" onChange={this.handleChange.bind(this)}>
                                <option value="-1"></option>
                                {!this.roomStore.loading ?
                                <>{console.log(this.isSelected)}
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
                        </Col>
                    </Row>
                    <Row><h4 style={{marginTop:"20px"}}>Pasirinkte patalpą ir laiką</h4></Row>
                    {!this.roomStore.loading ?
                                <>{console.log(this.isSelected)}
                                {this.roomStore.rooms.map((room, index) => {
                                     return (
                                            <Row>
                                                 <div className="card" id="card" key={index}>
                                                    <h5 className="card-title"><b>Patalpos pavadinimas: </b>{room.name}</h5>
                                                    <TimeList/>
                                                 </div>
                                            </Row>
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
                    <Row>
                        <Button variant="primary" size="lg">
                            Sukurti
                        </Button>
                    </Row>
                </Container>
            </>
        )
    }
}