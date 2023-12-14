import { observable } from 'mobx';
import { Activity, IActivity } from './Activity';

export interface IRoomActivity {
    isActive: boolean;
    isTrainerAccesable: boolean;
    equipment: string;
    info: string;
    activity: IActivity;
}

export class RoomActivity extends Activity {
    @observable public isActive: boolean;
    @observable public isTrainerAccesable: boolean;
    @observable public equipment: string;
    @observable public info: string;

    public constructor(item: IRoomActivity) {
        super(item.activity);
        this.isActive = item.isActive;
        this.isTrainerAccesable = item.isTrainerAccesable;
        this.equipment = item.equipment;
        this.info = item.info;
    }
}