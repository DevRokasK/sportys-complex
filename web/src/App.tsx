import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const App = () => {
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
}

export default App
