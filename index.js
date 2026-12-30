const dotenv = require('dotenv');
const { checkMemory, showOsIfAllowed } = require('./os');

const envFile = process.argv[2] || '.env';
dotenv.config({ path: envFile });
if (envFile !== '.env') {
  dotenv.config({ path: '.env' });
}

console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP_NUMBER);
console.log('Номер по списку:', process.env.LIST_NUMBER);
console.log('Режим:', process.env.MODE);

console.log('');
checkMemory();
showOsIfAllowed();
