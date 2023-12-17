import { observer } from 'mobx-react';
import { Component } from 'react';
import {
    FaBars, FaBaseballBall, FaBookmark, FaBookOpen, FaCalendarAlt, FaCalendarCheck, FaDoorClosed,
    FaHeadSideMask, FaHome, FaPeopleArrows, FaStar, FaUser
} from 'react-icons/fa';
import { Menu, MenuItem, Sidebar as SidebarComponent, SubMenu } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { Divider } from '@fluentui/react-components';

import { IAuthContextStore } from '../../stores/AuthContextStore';

type SidebarProperties = {
    store: IAuthContextStore;
};

type SidebarState = {
    collapsed: boolean;
};

class Sidebar extends Component<SidebarProperties, SidebarState> {
    constructor(properties: SidebarProperties) {
        super(properties);

        this.state = {
            collapsed: localStorage.getItem("sd-state-collapse") === "true" || false
        };
    }

    toggle = () => {
        this.setState((x) => {
            localStorage.setItem("sd-state-collapse", (!this.state.collapsed).toString());

            return { collapsed: !x.collapsed };
        });
    };

    render() {
        return (
            <SidebarComponent
                breakPoint={"sm"}
                className='sidebar'
                collapsed={this.state.collapsed}
                transitionDuration={500}
            >
                <div className='part'>
                    <div className='ceiling'>
                        <Menu>
                            <MenuItem icon={<FaBars />} onClick={this.toggle} className='collapser'>
                                Pompuok!
                            </MenuItem>
                        </Menu>

                        <Divider />

                        <Menu closeOnClick={true}>
                            <MenuItem icon={<FaHome />} component={<Link to='/page/home' />}>
                                Home
                            </MenuItem>

                            <MenuItem
                                icon={<FaBaseballBall />}
                                component={<Link to='/page/rooms' />}
                            >
                                Rooms
                            </MenuItem>

                            {(this.props.store.isAuthenticated &&
                                this.props.store.getUser.emailConfirmed && (
                                    <SubMenu label='Reservations' icon={<FaCalendarAlt />}>
                                        <MenuItem
                                            icon={<FaCalendarCheck />}
                                            component={<Link to='/page/reservations_all' />}
                                        >
                                            All reservations
                                        </MenuItem>

                                        {(!this.props.store.isAdmin || this.props.store.isAdmin) && (
                                            <>
                                                <MenuItem
                                                    icon={<FaBookOpen />}
                                                    component={<Link to='/page/reservations' />}
                                                >
                                                    Your reservations
                                                </MenuItem>

                                                <MenuItem
                                                    icon={<FaBookmark />}
                                                    component={<Link to='/page/reservation_create' />}
                                                >
                                                    Create a reservation
                                                </MenuItem>
                                            </>
                                        )}
                                    </SubMenu>
                                )) || (
                                    <MenuItem
                                        icon={<FaCalendarCheck />}
                                        component={<Link to='/page/reservations_all' />}
                                    >
                                        Reservations
                                    </MenuItem>
                                )}

                            {this.props.store.isAdmin && (
                                <>
                                    <MenuItem
                                        icon={<FaPeopleArrows />}
                                        component={<Link to='/page/user/list' />}
                                    >
                                        Users
                                    </MenuItem>

                                    <MenuItem
                                        icon={<FaStar />}
                                        component={<Link to='/page/reviews' />}
                                    >
                                        Reviews
                                    </MenuItem>
                                </>
                            )}
                        </Menu>

                        <Divider />
                    </div>

                    <div className='ground'>
                        <Divider />

                        <Menu closeOnClick={true}>
                            {this.props.store.isAuthenticated ? (
                                <>
                                    <SubMenu label='Profile' icon={<FaHeadSideMask />}>
                                        <MenuItem
                                            icon={<FaUser />}
                                            component={<Link to='/page/user/profile' />}
                                        >
                                            View profile
                                        </MenuItem>

                                        <MenuItem
                                            icon={<FaDoorClosed />}
                                            component={<Link to='/page/auth/logout' />}
                                        >
                                            Logout
                                        </MenuItem>
                                    </SubMenu>
                                </>
                            ) : (
                                <MenuItem
                                    icon={<FaUser />}
                                    component={<Link to='/page/auth/login' />}
                                >
                                    Login or Register
                                </MenuItem>
                            )}
                        </Menu>
                    </div>
                </div>
            </SidebarComponent>
        );
    }
}

export default observer(Sidebar);
