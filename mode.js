const dotenv = require('dotenv');

const envFile = process.argv[2] || '.env';
dotenv.config({ path: envFile });
if (envFile !== '.env') {
  dotenv.config({ path: '.env' });
}

console.log('Режим работы:', process.env.MODE);
