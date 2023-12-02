import { observer } from 'mobx-react';
import { Component } from 'react';

import ProfileForm from '../../components/user/ProfileForm';
import { IUser } from '../../models/user/User';

type ProfileProperties = {
    user: IUser;
};

class Profile extends Component<ProfileProperties> {
    render() {
        return (
            <div className='h-100 w-100'>
                <ProfileForm user={this.props.user} />
            </div>
        );
    }
}

export default observer(Profile);
