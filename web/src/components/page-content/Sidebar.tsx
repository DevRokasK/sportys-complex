import { useState } from 'react';
import { Menu, MenuItem, Sidebar as SidebarComponent } from 'react-pro-sidebar';
import { Link } from "react-router-dom";
import { FaBars, FaHome, FaUser, FaBaseballBall, FaCalendarCheck } from "react-icons/fa";
import { Divider } from "@fluentui/react-components"

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <SidebarComponent
            collapsed={collapsed}
            breakPoint={"sm"}
            className='sidebar'
        >
            <Menu>
                <MenuItem
                    icon={<FaBars />}
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <button className='sidebar-btn'>
                        Pompuok!
                    </button>
                </MenuItem>

            </Menu>

            <Menu>
                <Divider />

                <MenuItem
                    icon={<FaHome />}
                    component={(
                        <Link to="/page/home" />
                    )}
                >
                    Home
                </MenuItem>

                <MenuItem
                    icon={<FaUser />}
                    component={(
                        <Link to="/page/user" />
                    )}
                >
                    User
                </MenuItem>

                <MenuItem
                    icon={<FaBaseballBall />}
                    component={(
                        <Link to="/page/rooms" />
                    )}
                >
                    Rooms
                </MenuItem>

                <MenuItem
                    icon={<FaCalendarCheck />}
                    component={(
                        <Link to="/page/reservations" />
                    )}
                >
                    Jūsų rezervacijos
                </MenuItem>

                <MenuItem
                    icon={<FaCalendarCheck />}
                    component={(
                        <Link to="/page/reservation_create" />
                    )}
                >
                    Sukurti rezervaciją
                </MenuItem>
            </Menu>
        </SidebarComponent >
    );
};

export default Sidebar;
