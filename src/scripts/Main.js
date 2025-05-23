import ComponentFactory from './ComponentFactory';
import Icons from './utils/Icons';

class Main {
  constructor() {
    this.init();
  }

  init() {
    Icons.load();

    new ComponentFactory();

    document.documentElement.classList.add('has-js');
  }
}
new Main();
