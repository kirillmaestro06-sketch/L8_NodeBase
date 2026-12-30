const bcrypt = require('bcrypt');

const passwords = [
  'pass1', 'pass2', 'pass3', 'pass4', 'pass5',
  'pass6', 'pass7', 'pass8', 'pass9', 'pass10',
  'pass11', 'pass12', 'pass13',
];

async function run() {
  const allStart = Date.now();

  await Promise.all(
    passwords.map(async (pass, i) => {
      const start = Date.now();
      await bcrypt.hash(pass, 10);
      const time = Date.now() - start;
      console.log(`Пароль ${i + 1}: ${time} мс`);
    })
  );

  console.log(`Всего: ${Date.now() - allStart} мс`);
  console.log(
    '\nВывод: в libuv по умолчанию 4 потока (UV_THREADPOOL_SIZE=4), поэтому bcrypt ' +
    'считает пароли пачками по 4 штуки. Из-за этого первые 4 заканчиваются быстро, ' +
    'следующие ждут очереди и выходят примерно в 2, 3 и 4 раза дольше.'
  );
}

run();
