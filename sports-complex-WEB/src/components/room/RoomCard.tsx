import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { FaEdit, FaInfoCircle } from 'react-icons/fa';
import { HiDocumentReport } from 'react-icons/hi';
import { ImBin } from 'react-icons/im';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { Room } from '../../models/room/Room';
import { IConfigurationStore } from '../../stores/ConfigurationStore';
import RoomStore from '../../stores/RoomStore';

type RoomCardProperties = {
  configurationStore: IConfigurationStore;
  room: Room;
  roomStore: RoomStore;
  type: string;
};

const RoomCard = ({ configurationStore, room, roomStore: store, type }: RoomCardProperties) => {
  const [showDelete, setShowDelete] = useState<boolean>(false);
  const [showReportGeneration, setShowReportGeneration] = useState<boolean>(false);
  const [pictureUrl, setPictureUrl] = useState<string>(room.pictureUrl);

  useEffect(() => {
    const img = new Image();

    img.onerror = () => setPictureUrl(configurationStore.DEFAULT_ROOM_PICTURE_URL);

    img.src = room.pictureUrl;
  }, [room.pictureUrl]);

  const handleDelete = async () => {
    await store.delete(room)
      .then((result) => {
        if (!result) {
          store.rooms = store.rooms.filter((r) => r.id !== room.id);

          setShowDelete(false);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const downloadReport = async () => {
    setShowReportGeneration(false);
  };

  return (
    <>
      <div className="card" id={type}>
        <img className="card-img-top" src={pictureUrl} alt="room-image.png" />

        <div className="card-body">
          <h5 className="card-title">{room.name}</h5>

          <p className="card-text">{room.description}</p>
          <p className="card-text">⭐ <strong>{`⌞${room.reviewStore.score ? room.reviewStore.scoreFixed : '∅'}⌝`}</strong></p>

          <div>
            <Menu>
              <MenuItem
                icon={<FaInfoCircle />}
                component={<Link to={`/page/room/${room.id}`} />}
              >
                More information
              </MenuItem>

              {store.rootStore.authContextStore.isAdmin && (
                <>

                  <MenuItem
                    icon={<HiDocumentReport />}
                    onClick={() => setShowReportGeneration(true)}
                  >
                    Generate report
                  </MenuItem>

                  <MenuItem
                    icon={<FaEdit />}
                    component={<Link to={`/page/room-edit/${room.id}`} />}
                  >
                    Edit
                  </MenuItem>

                  <MenuItem
                    className="action-button"
                    onClick={() => setShowDelete(true)}
                    icon={<ImBin />}
                  >
                    Delete
                  </MenuItem>
                </>
              )}
            </Menu>
          </div>
        </div>
      </div>

      {showDelete && (
        <Modal show={true} onHide={() => setShowDelete(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Deletion</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <p>Are you sure you want to delete this room?</p>
          </Modal.Body>

          <Modal.Footer className='w-100'>
            <button className='bg-accent-primary-hoverable p-1 rounded-1 w-25' onClick={() => setShowDelete(false)}>
              Cancel
            </button>

            <button className='bg-accent-primary-hoverable p-1 rounded-1 w-25' onClick={handleDelete}>
              Delete
            </button>
          </Modal.Footer>
        </Modal>
      )}

      {showReportGeneration && (
        <Modal show={true} onHide={() => setShowReportGeneration(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Generate Report</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <div>
              <p>Room Name: {room.name}</p>
              <p>
                Review Score:{" "}
                {room.reviewStore.score.toPrecision(2)}
              </p>
              <p>Occupancy Today: {Math.floor(Math.random() * 101)}%</p>
              <p>
                Occupancy Comparison: {Math.floor(Math.random() * 101)}%
              </p>
              <p>Occupancy Average: {Math.floor(Math.random() * 101)}%</p>
            </div>
          </Modal.Body>

          <Modal.Footer className='w-100'>
            <button
              className='bg-accent-primary-hoverable p-1 rounded-1 w-25'
              onClick={() => setShowReportGeneration(false)}
            >
              Close
            </button>

            <button
              className='bg-accent-primary-hoverable p-1 rounded-1 w-50'
              onClick={downloadReport}
            >
              Download Report
            </button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
};

export default observer(RoomCard);
