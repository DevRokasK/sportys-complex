import React from 'react';
import { Button, Modal } from 'react-bootstrap';
import { FaEdit, FaInfoCircle } from 'react-icons/fa';
import { HiDocumentReport } from 'react-icons/hi';
import { ImBin } from 'react-icons/im';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { Room } from '../models/Room';
import { RoomStore } from '../stores/RoomStore';

export interface IRoomsProps {
  store: RoomStore;
}

export class Rooms extends React.Component<IRoomsProps> {
  private roomStore: RoomStore;
  private confirmDeleteIndex: number | null = null;
  private generateReportIndex: number | null = null;

  public constructor(props: IRoomsProps) {
    super(props);
    this.roomStore = props.store;
  }

  public render() {
    return (
      <>
        <header>
          <h1>Rooms</h1>
        </header>

        <Link to="/page/new-room" className="create-room-button">
          Create Room
        </Link>

        {!this.roomStore.loading ? (
          <div className="flexContainer">
            {this.roomStore.rooms.map((room, index) => {
              if (index === 0) {
                return this.getCard("topCard", room, index);
              } else if (index === 1 || index === 2) {
                return this.getCard("secondCard", room, index);
              } else {
                return this.getCard("card", room, index);
              }
            })}
          </div>
        ) : (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {this.confirmDeleteIndex !== null && (
          <Modal show={true} onHide={() => this.cancelDelete()}>
            <Modal.Header closeButton>
              <Modal.Title>Confirm Deletion</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p>Are you sure you want to delete this room?</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => this.cancelDelete()}>
                No
              </Button>
              <Button variant="primary" onClick={() => this.handleDelete()}>
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
        )}

        {this.generateReportIndex !== null && (
          <Modal show={true} onHide={() => this.cancelGenerateReport()}>
            <Modal.Header closeButton>
              <Modal.Title>Generate Report</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {this.generateReportIndex !== null &&
                this.roomStore.rooms[this.generateReportIndex] && (
                  <div>
                    <p>Room Name: {this.roomStore.rooms[this.generateReportIndex].name}</p>
                    <p>Review Score: {this.roomStore.rooms[this.generateReportIndex].reviewStore.score.toPrecision(2)}</p>
                    <p>Occupancy Today: {Math.floor(Math.random() * 101)}%</p>
                    <p>Occupancy Comparison: {Math.floor(Math.random() * 101)}%</p>
                    <p>Occupancy Average: {Math.floor(Math.random() * 101)}%</p>
                  </div>
                )}
            </Modal.Body>
            <Modal.Footer>
              <Button className="report-button" variant="secondary" onClick={() => this.cancelGenerateReport()}>
                Close
              </Button>
              <Button className="report-button" variant="primary" onClick={() => this.exportToPdf()}>
                Save as PDF
              </Button>
            </Modal.Footer>
          </Modal>
        )}
      </>
    );
  }

  private selectRoom = (room: Room) => {
    this.roomStore.selectRoom(room);
  };

  private getCard = (type: string, room: Room, index: number) => {
    return (
      <div className="card" id={type} key={index}>
        <img className="card-img-top" src={room.pictureURL} alt="gym image" />
        <div className="card-body">
          <h5 className="card-title">{room.name}</h5>
          <p className="card-text">{room.description}</p>
          <p className="card-text">
            Score: {room.reviewStore.score.toPrecision(2)}
          </p>
          <div onClick={() => this.selectRoom(room)}>
            <Menu>
              <MenuItem
                icon={<FaInfoCircle />}
                component={<Link to={`/page/room/${room.id}`} />}
              >
                More Information
              </MenuItem>

              <MenuItem
                className="action-button"
                onClick={() => this.showDeleteConfirmation(index)}
                icon={<ImBin />}
              >
                Remove
              </MenuItem>

              <MenuItem
                icon={<FaEdit />}
                component={<Link to={`/page/edit-room/${room.id}`} />}
              >
                Edit
              </MenuItem>

              <MenuItem
                icon={<HiDocumentReport />}
                onClick={() => this.showGenerateReport(index)}
              >
                Generate report
              </MenuItem>
            </Menu>
          </div>
        </div>
      </div>
    );
  };

  private showDeleteConfirmation = (index: number) => {
    this.confirmDeleteIndex = index;
    this.forceUpdate();
  };

  private showGenerateReport = (index: number) => {
    this.generateReportIndex = index;
    this.forceUpdate();
  };

  private cancelGenerateReport = () => {
    this.generateReportIndex = null;
    this.forceUpdate();
  };

  private cancelDelete = () => {
    this.confirmDeleteIndex = null;
    this.forceUpdate();
  };

  private handleDelete = () => {
    if (this.confirmDeleteIndex !== null) {
      const roomId = this.roomStore.rooms[this.confirmDeleteIndex].id;
      // Implement the logic to remove the room using roomId
      this.roomStore.rooms.splice(this.confirmDeleteIndex, 1);
      // After deletion, reset the confirmation state
      this.cancelDelete();
    }
  };

  private exportToPdf = () => {
    // Implement the logic to export the content to PDF
    // ...
  };
}
