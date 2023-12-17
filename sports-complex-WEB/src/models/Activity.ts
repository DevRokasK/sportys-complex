import { observable } from 'mobx';

import { BaseItem } from './BaseItem';

interface IActivity {
    description: string;
    id: number;
    name: string;
    recommendedClients: number;
}

class Activity extends BaseItem implements IActivity {
    @observable public description: string;
    @observable public id: number;
    @observable public name: string;
    @observable public recommendedClients: number;

    public constructor(data: IActivity) {
        super();

        this.description = data.description;
        this.id = data.id;
        this.name = data.name;
        this.recommendedClients = data.recommendedClients;
    }
}
export { Activity };
export default Activity;
export type { IActivity };
