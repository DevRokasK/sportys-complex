import { IUser } from '../user/User';

type AuthSuccess = {
    tokenJwt: string;
    user: IUser;
}

export default AuthSuccess;
