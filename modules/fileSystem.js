const fs = require('fs');
const path = require('path');

const allowedExt = ['.txt', '.json', '.rtf'];
const serviceFiles = [
  'node_modules',
  '.git',
  '.gitignore',
  '.env',
  '.env.development',
  '.env.production',
  '.env.domain',
  '.env.example',
  'package.json',
  'package-lock.json',
  'nodemon.json',
];

function checkExt(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!allowedExt.includes(ext)) {
    throw new Error(`Поддерживаются только файлы ${allowedExt.join(', ')}`);
  }
}

function toText(data) {
  return typeof data === 'string' ? data : JSON.stringify(data, null, 2);
}

// синхронные функции

function writeFileSync(filePath, data) {
  checkExt(filePath);
  const full = path.resolve(filePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, toText(data), 'utf8');
}

function readFileSync(filePath) {
  checkExt(filePath);
  return fs.readFileSync(path.resolve(filePath), 'utf8');
}

function updateFileSync(filePath, newData) {
  checkExt(filePath);
  const full = path.resolve(filePath);
  fs.writeFileSync(full, '', 'utf8');
  fs.writeFileSync(full, toText(newData), 'utf8');
}

function clearFileSync(filePath) {
  checkExt(filePath);
  fs.writeFileSync(path.resolve(filePath), '', 'utf8');
}

function cleanNoiseSync(filePath) {
  checkExt(filePath);
  const full = path.resolve(filePath);
  const text = fs.readFileSync(full, 'utf8');
  const cleaned = text.replace(/\d/g, '').toLowerCase();
  fs.writeFileSync(full, cleaned, 'utf8');
  return cleaned;
}

function copyFileSync(src, dest) {
  checkExt(src);
  checkExt(dest);
  const to = path.resolve(dest);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.resolve(src), to);
}

function createDirSync(dirPath) {
  fs.mkdirSync(path.resolve(dirPath), { recursive: true });
}

function deleteDirSync(dirPath) {
  fs.rmSync(path.resolve(dirPath), { recursive: true, force: true });
}

function listFilesSync(root = process.cwd()) {
  const result = [];

  function scan(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
      if (serviceFiles.includes(item.name)) continue;
      const full = path.join(dir, item.name);
      if (item.isDirectory()) {
        scan(full);
      } else {
        result.push(full);
      }
    }
  }

  scan(path.resolve(root));
  return result;
}

function deleteAllSync(root = process.cwd()) {
  const base = path.resolve(root);
  const items = fs.readdirSync(base, { withFileTypes: true });
  for (const item of items) {
    if (serviceFiles.includes(item.name)) continue;
    fs.rmSync(path.join(base, item.name), { recursive: true, force: true });
  }
}

// асинхронные функции

async function writeFileAsync(filePath, data) {
  checkExt(filePath);
  const full = path.resolve(filePath);
  await fs.promises.mkdir(path.dirname(full), { recursive: true });
  await fs.promises.writeFile(full, toText(data), 'utf8');
}

async function readFileAsync(filePath) {
  checkExt(filePath);
  return fs.promises.readFile(path.resolve(filePath), 'utf8');
}

async function updateFileAsync(filePath, newData) {
  checkExt(filePath);
  const full = path.resolve(filePath);
  await fs.promises.writeFile(full, '', 'utf8');
  await fs.promises.writeFile(full, toText(newData), 'utf8');
}

async function clearFileAsync(filePath) {
  checkExt(filePath);
  await fs.promises.writeFile(path.resolve(filePath), '', 'utf8');
}

async function cleanNoiseAsync(filePath) {
  checkExt(filePath);
  const full = path.resolve(filePath);
  const text = await fs.promises.readFile(full, 'utf8');
  const cleaned = text.replace(/\d/g, '').toLowerCase();
  await fs.promises.writeFile(full, cleaned, 'utf8');
  return cleaned;
}

async function copyFileAsync(src, dest) {
  checkExt(src);
  checkExt(dest);
  const to = path.resolve(dest);
  await fs.promises.mkdir(path.dirname(to), { recursive: true });
  await fs.promises.copyFile(path.resolve(src), to);
}

async function createDirAsync(dirPath) {
  await fs.promises.mkdir(path.resolve(dirPath), { recursive: true });
}

async function deleteDirAsync(dirPath) {
  await fs.promises.rm(path.resolve(dirPath), { recursive: true, force: true });
}

async function listFilesAsync(root = process.cwd()) {
  const result = [];

  async function scan(dir) {
    const items = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const item of items) {
      if (serviceFiles.includes(item.name)) continue;
      const full = path.join(dir, item.name);
      if (item.isDirectory()) {
        await scan(full);
      } else {
        result.push(full);
      }
    }
  }

  await scan(path.resolve(root));
  return result;
}

async function deleteAllAsync(root = process.cwd()) {
  const base = path.resolve(root);
  const items = await fs.promises.readdir(base, { withFileTypes: true });
  for (const item of items) {
    if (serviceFiles.includes(item.name)) continue;
    await fs.promises.rm(path.join(base, item.name), {
      recursive: true,
      force: true,
    });
  }
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanNoiseSync,
  copyFileSync,
  createDirSync,
  deleteDirSync,
  listFilesSync,
  deleteAllSync,
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanNoiseAsync,
  copyFileAsync,
  createDirAsync,
  deleteDirAsync,
  listFilesAsync,
  deleteAllAsync,
};
