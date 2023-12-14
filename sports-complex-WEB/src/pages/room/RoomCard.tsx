import { observer } from 'mobx-react';
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { FaEdit, FaInfoCircle } from 'react-icons/fa';
import { HiDocumentReport } from 'react-icons/hi';
import { ImBin } from 'react-icons/im';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { Room } from '../../models/Room';
import RoomStore from '../../stores/RoomStore';

type RoomCardProperties = {
  index: number;
  room: Room;
  store: RoomStore;
  type: string;
};

const RoomCard = ({ index, room, store, type }: RoomCardProperties) => {
  const [confirmDeleteIndex, setConfirmDeleteIndex] = useState<number | null>(
    null
  );
  const [generateReportIndex, setGenerateReportIndex] = useState<number | null>(
    null
  );

  const handleDelete = async () => {
    if (confirmDeleteIndex !== null) {
      const roomId = store.rooms[confirmDeleteIndex].id;

      try {
        await fetch(`https://localhost:8088/api/rooms/${roomId}`, {
          method: "DELETE",
        });

        store.rooms.splice(confirmDeleteIndex, 1);
        setConfirmDeleteIndex(null);
      } catch (error) {
        console.error("Error deleting room:", error);
      }
    }
  };

  const showDeleteConfirmation = (index: number) => {
    setConfirmDeleteIndex(index);
  };

  const showGenerateReport = (index: number) => {
    setGenerateReportIndex(index);
  };

  const cancelGenerateReport = () => {
    setGenerateReportIndex(null);
  };

  const cancelDelete = () => {
    setConfirmDeleteIndex(null);
  };

  const exportToPdf = () => {
    // Implement the logic to export the content to PDF
    // ...
  };

  return (
    <>
      <div className="card" id={type} key={index}>
        <img className="card-img-top" src={room.pictureUrl} alt="gym image" />

        <div className="card-body">
          <h5 className="card-title">{room.name}</h5>
          <p className="card-text">{room.description}</p>
          <p className="card-text">{room.personPrice}</p>
          <p className="card-text">{room.maxClients}</p>
          <p className="card-text">
            Score: {room.reviewStore.score.toPrecision(2)}
          </p>

          <div onClick={() => store.selectRoom(room)}>
            <Menu>
              <MenuItem
                icon={<FaInfoCircle />}
                component={<Link to={`/page/room/${room.id}`} />}
              >
                More Information
              </MenuItem>

              <MenuItem
                className="action-button"
                onClick={() => showDeleteConfirmation(index)}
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
                onClick={() => showGenerateReport(index)}
              >
                Generate report
              </MenuItem>
            </Menu>
          </div>
        </div>
      </div>

      {confirmDeleteIndex !== null && (
        <Modal show={true} onHide={cancelDelete}>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Deletion</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Are you sure you want to delete this room?</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={cancelDelete}>
              No
            </Button>
            <Button variant="primary" onClick={handleDelete}>
              Yes
            </Button>
          </Modal.Footer>
        </Modal>
      )}

      {generateReportIndex !== null && (
        <Modal show={true} onHide={cancelGenerateReport}>
          <Modal.Header closeButton>
            <Modal.Title>Generate Report</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {generateReportIndex !== null &&
              store.rooms[generateReportIndex] && (
                <div>
                  <p>Room Name: {store.rooms[generateReportIndex].name}</p>
                  <p>
                    Review Score:{" "}
                    {store.rooms[
                      generateReportIndex
                    ].reviewStore.score.toPrecision(2)}
                  </p>
                  <p>Occupancy Today: {Math.floor(Math.random() * 101)}%</p>
                  <p>
                    Occupancy Comparison: {Math.floor(Math.random() * 101)}%
                  </p>
                  <p>Occupancy Average: {Math.floor(Math.random() * 101)}%</p>
                </div>
              )}
          </Modal.Body>
          <Modal.Footer>
            <Button
              className="report-button"
              variant="secondary"
              onClick={cancelGenerateReport}
            >
              Close
            </Button>
            <Button
              className="report-button"
              variant="primary"
              onClick={exportToPdf}
            >
              Save as PDF
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
};

export default observer(RoomCard);
