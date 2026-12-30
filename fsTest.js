const path = require('path');
const fsMod = require('./modules/fileSystem');

const tmp = path.join(__dirname, 'tmp_fs');

async function run() {
  // sync
  fsMod.createDirSync(path.join(tmp, 'sync'));
  const sTxt = path.join(tmp, 'sync', 'test.txt');
  const sJson = path.join(tmp, 'sync', 'test.json');
  const sRtf = path.join(tmp, 'sync', 'test.rtf');

  fsMod.writeFileSync(sTxt, 'ПриВеТ 123 МиР 456');
  console.log('sync txt:', fsMod.readFileSync(sTxt));

  fsMod.writeFileSync(sJson, { a: 1, b: 'ok' });
  fsMod.writeFileSync(sRtf, '{\\rtf1\\ansi test 2026}');

  fsMod.updateFileSync(sTxt, 'НоВыЙ ТекСт 789');
  console.log('sync update:', fsMod.readFileSync(sTxt));

  console.log('sync clean:', fsMod.cleanNoiseSync(sTxt));

  fsMod.copyFileSync(sTxt, path.join(tmp, 'sync', 'copy.txt'));
  fsMod.clearFileSync(sTxt);
  console.log('sync clear:', JSON.stringify(fsMod.readFileSync(sTxt)));

  console.log('sync файлов в проекте:', fsMod.listFilesSync(__dirname).length);

  // тест deleteAllSync в отдельной папке чтобы не снести сам проект
  const delSync = path.join(tmp, 'del_sync');
  fsMod.writeFileSync(path.join(delSync, 'a.txt'), '1');
  fsMod.writeFileSync(path.join(delSync, 'package.json'), '{}');
  fsMod.deleteAllSync(delSync);

  // async
  await fsMod.createDirAsync(path.join(tmp, 'async'));
  const aTxt = path.join(tmp, 'async', 'test.txt');
  await fsMod.writeFileAsync(aTxt, 'HeLLo 123 WoRLd');
  console.log('async txt:', await fsMod.readFileAsync(aTxt));

  await fsMod.writeFileAsync(path.join(tmp, 'async', 'test.json'), { ok: true });
  await fsMod.writeFileAsync(path.join(tmp, 'async', 'test.rtf'), '{\\rtf1 async}');

  await fsMod.updateFileAsync(aTxt, 'ОбНоВлЕнО 555');
  console.log('async clean:', await fsMod.cleanNoiseAsync(aTxt));

  await fsMod.copyFileAsync(aTxt, path.join(tmp, 'async', 'copy.txt'));
  await fsMod.clearFileAsync(aTxt);

  const files = await fsMod.listFilesAsync(__dirname);
  console.log('async файлов в проекте:', files.length);

  const delAsync = path.join(tmp, 'del_async');
  await fsMod.writeFileAsync(path.join(delAsync, 'b.txt'), '2');
  await fsMod.writeFileAsync(path.join(delAsync, 'package.json'), '{}');
  await fsMod.deleteAllAsync(delAsync);

  await fsMod.deleteDirAsync(tmp);
  console.log('Проверка ФС завершена');
}

run();
