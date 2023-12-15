import { makeObservable, observable } from 'mobx';

import { Activity } from '../Activity';
import BaseItem from '../BaseItem';

export interface IRoomActivity {
  active: boolean;
  trainer: boolean;
  providedEquipment: string;
  description: string;
  activity: Activity;
}

export class RoomActivity extends BaseItem implements IRoomActivity {
  @observable public active: boolean;
  @observable public trainer: boolean;
  @observable public providedEquipment: string;
  @observable public description: string;
  @observable public activity: Activity;

  public constructor(item: IRoomActivity) {
    super();

    makeObservable(this);

    this.active = item.active;
    this.activity = item.activity;
    this.trainer = item.trainer;
    this.providedEquipment = item.providedEquipment;
    this.description = item.description;
  }
}
