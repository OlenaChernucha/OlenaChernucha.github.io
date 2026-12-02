import Person from './User.js';              // default: ім'я довільне
import { log as logger } from './analytics.js'; // аліас

const user = new Person('Олена');
logger(user.greet());