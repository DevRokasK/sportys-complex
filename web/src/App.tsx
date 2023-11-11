/* import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/page-content/Sidebar';
import Footer from './components/page-content/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export const App = () => {
    return (
        <div className={"app"}>
            <Sidebar />

            <main>
                <div className={"content"}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/page/home" element={<Home />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>

                <div className={"footer"}>
                    <Footer />
                </div>
            </main>
        </div>
    );
} */


import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/page-content/Sidebar';
import Footer from './components/page-content/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { Reservation } from './pages/Reservation';
import React from 'react';
import { RootStore } from './stores/RootStore';

export class App extends React.Component {
    private store: RootStore;

    public constructor(props: any) {
        super(props);
        this.store = new RootStore();
    }

    //Dabar galima perduoti duomenis i puslapius
    public render(): JSX.Element {
        return (
            <div className={"app"} >
                <Sidebar />

                <main>
                    <div className={"content"}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/page/home" element={<Home />} />
                            <Route path="/page/reservation" element={<Reservation />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </div>

                    <div className={"footer"}>
                        <Footer />
                    </div>
                </main>
            </div>
        );
    }
}
