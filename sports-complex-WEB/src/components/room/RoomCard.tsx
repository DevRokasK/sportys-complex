import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { FaEdit, FaInfoCircle } from 'react-icons/fa';
import { HiDocumentReport } from 'react-icons/hi';
import { ImBin } from 'react-icons/im';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { Room } from '../../models/room/Room';
import { IConfigurationStore } from '../../stores/ConfigurationStore';
import RoomStore from '../../stores/RoomStore';
import RoomDeleteModal from './RoomDeleteModal';
import RoomReportModal from './RoomReportModal';

type RoomCardProperties = {
  configurationStore: IConfigurationStore;
  room: Room;
  roomStore: RoomStore;
  type: string;
};

const RoomCard = ({ configurationStore, room, roomStore: store, type }: RoomCardProperties) => {
  const [showDelete, setDeleteShow] = useState<boolean>(false);
  const [showReport, setReportShow] = useState<boolean>(false);
  const [pictureUrl, setPictureUrl] = useState<string>(room.pictureUrl);

  useEffect(() => {
    const img = new Image();

    img.onerror = () => setPictureUrl(configurationStore.DEFAULT_ROOM_PICTURE_URL);

    img.src = room.pictureUrl;
  }, [room.pictureUrl]);

  const deleteRoom = async () => {
    await store.delete(room.id)
      .then((result) => {
        if (!result) {
          setDeleteShow(false);
        }
      })
      .catch((error) => {
        console.log(error);
      });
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
                    onClick={() => setReportShow(true)}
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
                    onClick={() => setDeleteShow(true)}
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
        <RoomDeleteModal onDelete={deleteRoom} onHide={() => setDeleteShow(false)} />
      )}

      {showReport && (
        <RoomReportModal onHide={() => setReportShow(false)} room={room} store={store} />
      )}
    </>
  );
};

export default observer(RoomCard);
