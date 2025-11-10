import { Component } from '@angular/core';
import { BravoCoreHelper } from '@bravo-infra/core/helper';

@Component({
  selector: 'lib-br-control-base',
  template: '',
})
export class BravoControlBase {
  public something = BravoCoreHelper.getSomething();
}
