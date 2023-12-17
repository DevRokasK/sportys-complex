import { makeObservable, observable } from 'mobx';

import { IActivity } from '../Activity';
import BaseItem from '../BaseItem';

export interface IRoomActivity {
    active: boolean;
    activity: IActivity;
    description: string;
    id?: number;
    providedEquipment: string;
    trainer: boolean;
}

export class RoomActivity extends BaseItem implements IRoomActivity {
    @observable public active: boolean;
    @observable public activity: IActivity;
    @observable public description: string;
    @observable public id: number;
    @observable public providedEquipment: string;
    @observable public trainer: boolean;

    public constructor(item: IRoomActivity) {
        super();

        makeObservable(this);

        this.active = item.active;
        this.activity = item.activity;
        this.description = item.description;
        this.id = item.id;
        this.providedEquipment = item.providedEquipment;
        this.trainer = item.trainer;
    }
}
