import { observable } from 'mobx';

import { BaseItem } from './BaseItem';

interface IActivity {
  id: number;
  name: string;
  recommendedClients: number;
  description: string;
}

class Activity extends BaseItem implements IActivity {
  @observable public id: number;
  @observable public name: string;
  @observable public recommendedClients: number;
  @observable public description: string;

  public constructor(data: any) {
    super();
    this.id = data.id;
    this.name = data.name;
    this.recommendedClients = data.recomendedPersonCount;
    this.description = data.description;
  }
}
export { Activity };
export default Activity;
