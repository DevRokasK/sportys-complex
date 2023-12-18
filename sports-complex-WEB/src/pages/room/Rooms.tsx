import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { Button, Col, Dropdown, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import RoomCard from '../../components/room/RoomCard';
import { RoomStore } from '../../stores/RoomStore';

type RoomsProperties = {
  store: RoomStore;
};

const Rooms = ({ store }: RoomsProperties) => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [sortBy, setSortBy] = useState<string>("rec");

  useEffect(() => {
    store.init();
  }, [store]);

  const isRegistered = store.rootStore.authContextStore.isAuthenticated;

  const handleSortByChange = (value: string) => {
    setSortBy(value);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  let sortedRooms: any[] = [];

  if (sortBy !== "rec") {
    sortedRooms = store.rooms?.slice().sort((a, b) => {
      const ratingA = a.reviewStore.score !== null ? String(a.reviewStore.score) : '0';
      const ratingB = b.reviewStore.score !== null ? String(b.reviewStore.score) : '0';

      if (sortBy === "name") {
        return sortOrder === "desc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      } else if (sortBy === "rating") {
        return sortOrder === "desc" ? ratingA.localeCompare(ratingB) : ratingB.localeCompare(ratingA);
      }
      return 0;
    });
  } else if (sortBy === "rec") {
    sortedRooms = store.rooms.slice();
  }

  return (
    <>
      <header>
        <h1>Rooms</h1>
      </header>

      <Row>
        <Col>
          <div>
            {store.rootStore.authContextStore.isAdmin && (
              <Link to="/page/room-create">
                <Button
                  type="button"
                  className="bg-accent-primary-hoverable w-100"
                >
                  📌 Create New
                </Button>
              </Link>
            )}
          </div>
        </Col>

        <Col>
          <Dropdown data-bs-theme="light">
            <Dropdown.Toggle
              id="dropdown-button-dark-example1"
              variant="bg-accent-primary-hoverable w-100"
            >
              Sort by
            </Dropdown.Toggle>
            <Dropdown.Menu style={{ width: "100%" }}>
              <Dropdown.Item onClick={() => handleSortByChange("rec")}>
                {"Recommended rooms"}
              </Dropdown.Item>

              <Dropdown.Item onClick={() => handleSortByChange("name")}>
                {sortOrder === "asc" ? "Sort by name A-Z" : "Sort by name Z-A"}
              </Dropdown.Item>

              <Dropdown.Item onClick={() => handleSortByChange("rating")}>
                {sortOrder === "asc"
                  ? "Sort by rating 10 > 0"
                  : "Sort by rating 0 > 10"}
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Col>
      </Row>

      {store.loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="flexContainer">
          {isRegistered && sortBy === "rec" ? (
            <>
              {sortedRooms?.map((room, index) => (
                <RoomCard
                  key={room.id}
                  configurationStore={store.rootStore.configurationStore}
                  type={
                    index === 0
                      ? "topCardRec"
                      : index === 1 || index === 2
                        ? "secondCardRec"
                        : "cardRec"
                  }
                  roomStore={store}
                  room={room}
                />
              ))}
            </>
          ) : (
            <>
              {sortedRooms?.map((room) => (
                <RoomCard
                  key={room.id}
                  configurationStore={store.rootStore.configurationStore}
                  type={"secondCard"}
                  roomStore={store}
                  room={room}
                />
              ))}
            </>
          )}
        </div>
      )}
    </>
  );
};

export default observer(Rooms);
