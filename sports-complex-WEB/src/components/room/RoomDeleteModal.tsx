import { Modal } from 'react-bootstrap';

type DeleteModalProperties = {
    onDelete: () => void;
    onHide: () => void;
}

const RoomDeleteModal = ({ onDelete, onHide }: DeleteModalProperties) => {
    return (
        <Modal show={true} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>Confirm Deletion</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <p>Are you sure you want to delete this room?</p>
            </Modal.Body>

            <Modal.Footer className='w-100'>
                <button className='bg-accent-primary-hoverable p-1 rounded-1 w-25' onClick={onHide}>
                    🚫 Cancel
                </button>

                <button className='bg-accent-primary-hoverable p-1 rounded-1 w-25' onClick={onDelete}>
                    🗑️ Delete
                </button>
            </Modal.Footer>
        </Modal>
    );
};

export default RoomDeleteModal;