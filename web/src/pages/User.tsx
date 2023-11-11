import { NavLink, Route, Routes, useOutlet } from "react-router-dom";
import LogoutForm from "../components/user/forms/LogoutForm";
import ProfileForm from "../components/user/forms/ProfileForm";
import LoginForm from "../components/user/forms/LoginForm";
import RegisterForm from "../components/user/forms/RegisterForm";
import DeleteForm from "../components/user/forms/DeleteForm";
import EditForm from "../components/user/forms/EditForm";
import { User as UserModel } from "../models/User";

interface IUserProperties {
    location: string;
}

const User = ({ location }: IUserProperties) => {
    const outlet = useOutlet();

    return (
        <>
            <header>
                <h1>User</h1>
            </header>

            <div className="d-flex flex-row gap-5">
                <NavLink to={location + "/register"}>Register</NavLink>
                <NavLink to={location + "/login"}>Login</NavLink>
                <NavLink to={location + "/profile"}>Profile</NavLink>
                <NavLink to={location + "/logout"}>Logout</NavLink>

                <NavLink to={location + "/1/delete"}>Delete</NavLink>
                <NavLink to={location + "/1/edit"}>Edit</NavLink>
            </div>

            <div>
                <Routes>
                    <Route path="/register" element={<RegisterForm />} />
                    <Route path="/login" element={<LoginForm />} />

                    <Route path="/profile" element={<ProfileForm user={userDefault} />}
                    />
                    <Route path="/logout" element={<LogoutForm />} />

                    <Route path="/:id/delete" element={<DeleteForm user={userDefault} />}
                    />
                    <Route path="/:id/edit" element={<EditForm user={userDefault} />} />
                </Routes>

                {outlet}
            </div>
        </>
    );
};

export default User;

const userDefault: UserModel = new UserModel({
    avatarUrl: "https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50",
    name: "John",
    surname: "Doe",
    username: "johndoe",
    email: "john.doe33@yahoo.co.uk",
    birthDate: new Date("1990-01-01"),
    phoneNumber: "+381 64 123 456"
});