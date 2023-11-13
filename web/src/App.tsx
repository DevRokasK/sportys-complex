import { Component } from 'react';
import { Route, Routes } from 'react-router-dom';

import AuthContext from './components/AuthContext';
import Footer from './components/page-content/Footer';
import Sidebar from './components/page-content/Sidebar';
import AuthorizationLevel from './constants/AuthorizeLevel';
import { CreateReservation } from './pages/Create_reservation';
import { EditRoom } from './pages/EditRoom';
import Home from './pages/Home';
import { NewRoom } from './pages/NewRoom';
import NotFound from './pages/NotFound';
import { ReservationEdit } from './pages/ReservationEdit';
import { RoomInfo } from './pages/Room';
import { Rooms } from './pages/Rooms';
import User from './pages/user/User';
import { UserReservations } from './pages/User_reservations';
import { RootStore } from './stores/RootStore';
import { AllReservations } from './pages/All_reservations';

type AppState = {
    authorizationLevel: AuthorizationLevel;
    isAuthenticated: boolean;
}

class App extends Component<any, AppState> {
    private store: RootStore;

    constructor(properties: any) {
        super(properties);

        this.state = {
            authorizationLevel: 0,
            isAuthenticated: true
        }

        this.store = new RootStore();
    }

    getAuthorizationLevel = () => {
        return this.state.authorizationLevel;
    };

    isAuthenticated = () => {
        return this.state.isAuthenticated;
    };

    setAuthenticated = (auth: boolean) => {
        this.setState(s => ({...s, isAuthenticated: auth }));
    };

    setAuthorizationLevel = (level: AuthorizationLevel) => {
        this.setState(s => ({...s, authorizationLevel: level }));
    };

    public render(): JSX.Element {
        return (
            <AuthContext.Provider value={{
                authorizationLevel: this.getAuthorizationLevel(),
                isAuthenticated: this.isAuthenticated(),
                setAuthenticated: this.setAuthenticated,
                setAuthorizationLevel: this.setAuthorizationLevel,
                user: this.store.userStore.users[0]
            }}>
                <div className={"app"} >
                    <Sidebar />

                    <main className="main">
                        <div className={"content"}>
                            <Routes>
                                <Route path="/" element={<Home />} />

                                <Route path="/page/*" element={(
                                    <Routes>
                                        <Route path="/home/*" element={<Home />} />
                                        <Route path="/user/*" element={<User store={this.store.userStore} />} />
                                        <Route path="/rooms/*" element={<Rooms store={this.store.roomStore} />} />
                                        <Route path="/room/*" element={<RoomInfo store={this.store.roomStore} />} />
                                        <Route path="/edit-room/*" element={<EditRoom store={this.store.roomStore} />} />
                                    <Route path="/new-room/*" element={<NewRoom store={this.store.roomStore} />} />
                                        <Route path="/reservations_all/*" element={<AllReservations reservationStore={this.store.reservationStore} roomStore={this.store.roomStore} />} />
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
            </AuthContext.Provider>
        );
    }
}

export default App;
