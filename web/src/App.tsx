import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/page-content/Sidebar';
import Footer from './components/page-content/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { Reservation } from './pages/Reservation';
import React from 'react';
import { RootStore } from './stores/RootStore';
import User from './pages/User';
import { Rooms } from './pages/Rooms';
import { RoomInfo } from './pages/Room';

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
                                    <Route path="/reservation/*" element={<Reservation />} />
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
