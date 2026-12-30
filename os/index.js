const os = require('os');
const path = require('path');
const dotenv = require('dotenv');

function showOsInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память:', (os.freemem() / 1024 ** 3).toFixed(2), 'ГБ');
  console.log('Домашняя папка:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

function checkMemory() {
  const freeGb = os.freemem() / 1024 ** 3;
  const ok = freeGb > 4;
  console.log(`Свободно ${freeGb.toFixed(2)} ГБ (больше 4 ГБ: ${ok ? 'да' : 'нет'})`);
  return ok;
}

function showOsIfAllowed() {
  if (process.env.MODE === 'admin') {
    showOsInfo();
  } else {
    console.log(`Нет доступа для режима ${process.env.MODE}, нужен admin`);
  }
}

if (require.main === module) {
  dotenv.config({ path: path.join(__dirname, '..', '.env') });
  checkMemory();
  showOsIfAllowed();
}

module.exports = { showOsInfo, checkMemory, showOsIfAllowed };
