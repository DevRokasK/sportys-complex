import { observer } from 'mobx-react';
import { Component } from 'react';
import {
    FaBars, FaBaseballBall, FaBookmark, FaBookOpen, FaCalendarAlt, FaCalendarCheck, FaDoorClosed,
    FaHeadSideMask, FaHome, FaPeopleArrows, FaStar, FaUser
} from 'react-icons/fa';
import { Menu, MenuItem, Sidebar as SidebarComponent, SubMenu } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { Divider } from '@fluentui/react-components';

import AuthStore from '../../stores/AuthStore';

type SidebarProperties = {
    store: AuthStore;
};

type SidebarState = {
    collapsed: boolean;
};

class Sidebar extends Component<SidebarProperties, SidebarState> {

    state: SidebarState = {
        collapsed: false
    };

    toggle = () => {
        this.setState((x) => ({ collapsed: !x.collapsed }));
    };

    render() {
        return (
            <SidebarComponent
                collapsed={this.state.collapsed}
                breakPoint={"sm"}
                className='sidebar'
            >
                <div className='part'>
                    <div className='ceiling'>
                        <Menu>
                            <MenuItem icon={<FaBars />} onClick={this.toggle} className='collapser'>
                                Pompuok!
                            </MenuItem>
                        </Menu>

                        <Divider />

                        <Menu>
                            <MenuItem icon={<FaHome />} component={<Link to='/page/home' />}>
                                Home
                            </MenuItem>

                            <MenuItem
                                icon={<FaBaseballBall />}
                                component={<Link to='/page/rooms' />}
                            >
                                Rooms
                            </MenuItem>

                            {(this.props.store.context.isAuthenticated && this.props.store.context.getUser.emailVerified && (
                                <SubMenu label='Reservations' icon={<FaCalendarAlt />}>
                                    <MenuItem
                                        icon={<FaCalendarCheck />}
                                        component={<Link to='/page/reservations_all' />}
                                    >
                                        All reservations
                                    </MenuItem>

                                    <MenuItem
                                        icon={<FaBookOpen />}
                                        component={<Link to='/page/reservations' />}
                                    >
                                        Your reservations
                                    </MenuItem>

                                    {this.props.store.context.isAdmin && (
                                        <MenuItem
                                            icon={<FaBookmark />}
                                            component={<Link to='/page/reservation_create' />}
                                        >
                                            Create a reservation
                                        </MenuItem>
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

                            {this.props.store.context.isAdmin && (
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

                        <Menu>
                            {this.props.store.context.isAuthenticated ? (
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
                                            component={<Link to='/page/user/logout' />}
                                        >
                                            Logout
                                        </MenuItem>
                                    </SubMenu>
                                </>
                            ) : (
                                <MenuItem
                                    icon={<FaUser />}
                                    component={<Link to='/page/user/login' />}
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
