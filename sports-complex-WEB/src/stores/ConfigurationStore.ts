import DefaultAvatarImage from '../assets/images/default-avatar.png';
import { BaseItem, IBaseItem } from '../models/BaseItem';

interface IConfigurationStore extends IBaseItem {
    COOKIE_REFRESH_ID: string;
    DEFAULT_AVATAR_URL: string;
    SERVER_ENDPOINT_API: string;
    TOKEN_JWT_ID: string;
}

class ConfigurationStore extends BaseItem implements IConfigurationStore {
    public COOKIE_REFRESH_ID: string = "__sc-rt00k_en";
    public DEFAULT_AVATAR_URL: string = DefaultAvatarImage;
    public SERVER_ENDPOINT_API: string = "https://localhost:8088/api";
    public TOKEN_JWT_ID: string = "__t0knJWT.";
}

export { ConfigurationStore };
export default ConfigurationStore;
export type { IConfigurationStore };
