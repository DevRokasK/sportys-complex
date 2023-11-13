import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export const Home = () => {
    let navigate = useNavigate();

    const redirect = () => {
        let path = `/page/rooms`;
        navigate(path);
    }

    return (
        <div className="homeBackground">
            <h1 className="homeText1">Take The First Step</h1>
            <h1 className="homeText2">To Do The First Set</h1>
            <Button variant="dark" className="homeButton" onClick={redirect}>Check out our gyms!</Button>
        </div>
    );
};
