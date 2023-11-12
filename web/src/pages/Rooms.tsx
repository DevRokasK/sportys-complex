import React from "react";
import { RoomStore } from "../stores/RoomStore";
import { Link, NavLink } from "react-router-dom";
import { Menu, MenuItem } from "react-pro-sidebar";
import { FaInfoCircle } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { ImBin } from "react-icons/im";
import { HiDocumentReport } from "react-icons/hi";
import { Room } from "../models/Room";

export interface IRoomsProps {
    store: RoomStore;
}

export class Rooms extends React.Component<IRoomsProps> {
    private roomStore: RoomStore;

    public constructor(props: IRoomsProps) {
        super(props);
        this.roomStore = props.store;

        this.roomStore.init();
    }

    public render() {
        return (
            <>
                <header>
                    <h1>Rooms</h1>
                </header>

                <div className="flexContainer">
                    <NavLink to="/page/new-room" className="create-room-button">
                        Create Room
                    </NavLink>
                    {this.roomStore.loading ? (
                        <div className="text-center">
                            <div className="spinner-border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="flexContainer">
                            {this.roomStore.rooms.map((room, index) => {
                                return (
                                    <div className="card" id="card" key={index}>
                                        <img className="card-img-top" src={room.pictureURL} alt="gym image" />
                                        <div className="card-body">
                                            <h5 className="card-title">{room.name}</h5>
                                            <p className="card-text">{room.description}</p>
                                            <p className="card-text">Score: {room.reviewStore.score.toPrecision(2)}</p>
                                            <div onClick={() => this.selectRoom(room)}>
                                                <Menu>
                                                    <MenuItem
                                                        icon={<FaInfoCircle />}
                                                        component={(
                                                            <Link to={`/page/room/${index}`} />
                                                        )}
                                                    >
                                                        More Information
                                                    </MenuItem>
                                                    
                                                    <MenuItem className="action-button" onClick={() => this.removeRoom(index)}
                                                        icon={<ImBin/>}>
                                                        Remove
                                                    </MenuItem>

                                                    <MenuItem
                                                        icon={<FaEdit/>}
                                                        component={(
                                                            <Link to={`/page/edit-room/${index}`} />
                                                        )}
                                                    >
                                                        Edit
                                                    </MenuItem>
                                                    <MenuItem
                                                        icon={<HiDocumentReport/>}
                                                        component={(
                                                            <Link to={`/page/edit-room/${index}`} />
                                                        )}
                                                    >
                                                        Generate report
                                                    </MenuItem>
                                                </Menu>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </>
        );
    }

    private selectRoom = (room: Room) => {
        this.roomStore.selectRoom(room);
    }

    private removeRoom = (index: number) => {
        // Implement the logic to remove the room
    }
}
