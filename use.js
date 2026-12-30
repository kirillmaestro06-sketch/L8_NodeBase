const path = require('path');
const { fetchData } = require('./modules/fetchData');
const { sortStrings } = require('./modules/sortStrings');
const { createDirAsync, writeFileAsync } = require('./modules/fileSystem');

async function run() {
  const { data: users, isLoading, error } = await fetchData(
    'https://jsonplaceholder.typicode.com/users'
  );

  if (error) {
    console.log('Ошибка загрузки:', error.message, '(isLoading:', isLoading, ')');
    return;
  }

  const names = sortStrings(users.map((u) => u.name));
  const byName = new Map(users.map((u) => [u.name, u.email]));
  const emails = names.map((name) => byName.get(name));

  const usersDir = path.join(__dirname, 'users');
  await createDirAsync(usersDir);
  await writeFileAsync(path.join(usersDir, 'names.txt'), names.join('\n'));
  await writeFileAsync(path.join(usersDir, 'emails.txt'), emails.join('\n'));

  console.log('Готово, записано пользователей:', names.length);
  names.forEach((name, i) => console.log(`${i + 1}. ${name} - ${emails[i]}`));
}

run();
