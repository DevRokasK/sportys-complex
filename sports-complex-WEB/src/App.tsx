import { Component, ReactNode } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';

import Footer from './components/page-content/Footer';
import Sidebar from './components/page-content/Sidebar';
import { AllReservations } from './pages/All_reservations';
import AuthPageBoostrap from './pages/auth/AuthPageBoostrap';
import { CreateReservation } from './pages/Create_reservation';
import { EditRoom } from './pages/room/EditRoom';
import { Home } from './pages/Home';
import { NewRoom } from './pages/room/NewRoom';
import NotFound from './pages/NotFound';
import { ReservationEdit } from './pages/ReservationEdit';
import { ReviewRaport } from './pages/review/Reviews';
import { RoomInfo } from './pages/room/Room';
import Rooms from './pages/room/Rooms';
import UserPageBootstrap from './pages/user/UserPageBootstrap';
import { UserReservations } from './pages/User_reservations';
import { RootStore } from './stores/RootStore';

class App extends Component {
    private store: RootStore;

    constructor(properties: any) {
        super(properties);

        this.store = new RootStore();
    }

    public render(): ReactNode {
        return (
            <div className={"app"}>
                <Sidebar store={this.store.authContextStore} />

                <main className='main'>
                    <div className={"content"}>
                        <Routes>
                            <Route path='/' element={<Home />} />

                            <Route path='/page' element={<Outlet />}>
                                <Route
                                    path='auth/*'
                                    element={
                                        <AuthPageBoostrap store={this.store.authContextStore} />
                                    }
                                />

                                <Route path='home/*' element={<Home />} />

                                <Route
                                    path='user/*'
                                    element={
                                        <UserPageBootstrap
                                            configurationStore={this.store.configurationStore}
                                            authContextStore={this.store.authContextStore}
                                            userStore={this.store.userStore}
                                        />
                                    }
                                />

                                <Route
                                    path='rooms/*'
                                    element={<Rooms
                                        store={this.store.roomStore}
                                    />
                                    }
                                />

                                <Route
                                    path='room/*'
                                    element={<RoomInfo
                                        store={this.store.roomStore}
                                        isAdmin={this.store.authContextStore.isAdmin ? this.store.authContextStore.isAdmin : false}
                                    />}
                                />

                                <Route
                                    path='edit-room/*'
                                    element={<EditRoom store={this.store.roomStore} />}
                                />

                                <Route
                                    path='new-room/*'
                                    element={<NewRoom store={this.store.roomStore} />}
                                />

                                <Route
                                    path='reservations_all/*'
                                    element={
                                        <AllReservations
                                            authContextStore={this.store.authContextStore}
                                            reservationStore={this.store.reservationStore}
                                            roomStore={this.store.roomStore}
                                        />
                                    }
                                />

                                <Route
                                    path='reservations/*'
                                    element={
                                        <UserReservations store={this.store.reservationStore}
                                            authContextStore={this.store.authContextStore}
                                            roomStore={this.store.roomStore} />
                                    }
                                />

                                <Route
                                    path='reservation_create/*'
                                    element={<CreateReservation authContextStore={this.store.authContextStore}
                                        reservationStore={this.store.reservationStore}
                                        roomStore={this.store.roomStore}
                                    />}
                                />

                                <Route
                                    path='reservation/*'
                                    element={
                                        <ReservationEdit reservationStore={this.store.reservationStore}
                                            roomStore={this.store.roomStore} />
                                    }
                                />

                                <Route
                                    path='reviews/*'
                                    element={<ReviewRaport
                                        store={this.store.roomStore}
                                        isAdmin={this.store.authContextStore.isAdmin ? this.store.authContextStore.isAdmin : false}
                                    />}
                                />

                                <Route path='*' element={<NotFound />} />
                            </Route>

                            <Route path='*' element={<NotFound />} />
                        </Routes>
                    </div>

                    <Footer />
                </main>
            </div>
        );
    }
}

export default App;
