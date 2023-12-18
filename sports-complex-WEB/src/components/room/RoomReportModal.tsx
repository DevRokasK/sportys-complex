import { Modal } from 'react-bootstrap';

import { Room } from '../../models/room/Room';
import RoomStore from '../../stores/RoomStore';

type RoomReportModalProperties = {
    onHide: () => void;
    room: Room;
    store: RoomStore;
};

const RoomReportModal = ({ onHide, room, store }: RoomReportModalProperties) => {
    // get report data from backend

    const download = () => {

    };

    return (
        <Modal show={true} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>Room Report</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <div>
                    <h5>
                        <strong>
                            {room.name}
                        </strong>
                    </h5>

                    <p>
                        Review Score:{" "}
                        {room.reviewStore.score.toPrecision(2)}
                    </p>
                </div>
            </Modal.Body>

            <Modal.Footer className='w-100'>
                <button
                    className='bg-accent-primary-hoverable p-1 rounded-1 w-25'
                    onClick={onHide}
                >
                    Close
                </button>

                <button
                    className='bg-accent-primary-hoverable p-1 rounded-1 w-50'
                    onClick={download}
                >
                    Download
                </button>
            </Modal.Footer>
        </Modal>
    );
};

export default RoomReportModal;