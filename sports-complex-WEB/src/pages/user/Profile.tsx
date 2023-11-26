import { Component } from 'react';

import ProfileForm from '../../components/user/forms/ProfileForm';
import { IUser } from '../../models/user/User';

type ProfileProperties = {
    user: IUser;
};

class Profile extends Component<ProfileProperties> {
    
    render() {
        return <ProfileForm user={this.props.user} />;
    };
}

export default Profile;
