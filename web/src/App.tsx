import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/page-content/Sidebar';
import Footer from './components/page-content/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { UserReservations } from './pages/User_reservations';
import React from 'react';
import { RootStore } from './stores/RootStore';
import User from './pages/User';
import { Rooms } from './pages/Rooms';
import { RoomInfo } from './pages/Room';
import { CreateReservation } from './pages/Create_reservation';
import { ReservationEdit } from './pages/ReservationEdit';
import { EditRoom } from './pages/EditRoom';
import { NewRoom } from './pages/NewRoom';

export class App extends React.Component {
    private store: RootStore;

    public constructor(props: any) {
        super(props);

        this.store = new RootStore();
    }

    public render(): JSX.Element {
        return (
            <div className={"app"} >
                <Sidebar />

                <main className="main">
                    <div className={"content"}>
                        <Routes>
                            <Route path="/" element={<Home />} />

                            <Route path="/page/*" element={(
                                <Routes>
                                    <Route path="/home/*" element={<Home />} />
                                    <Route path="/user/*" element={<User location='/page/user' />} />
                                    <Route path="/rooms/*" element={<Rooms store={this.store.roomStore} />} />
                                    <Route path="/room/*" element={<RoomInfo store={this.store.roomStore} />} />
                                    <Route path="/edit-room/*" element={<EditRoom store={this.store.roomStore} />} />
                                    <Route path="/new-room/*" element={<NewRoom store={this.store.roomStore} />} />
                                    <Route path="/reservations/*" element={<UserReservations store={this.store.reservationStore} />} />
                                    <Route path="/reservation_create/*" element={<CreateReservation store={this.store.roomStore} />} />
                                    <Route path="/reservation/*" element={<ReservationEdit store={this.store.reservationStore} />} />
                                </Routes>
                            )}
                            />

                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </div>

                    <Footer />
                </main>
            </div>
        );
    }
}
