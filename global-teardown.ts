import { promises as fs } from 'fs';

export default async function globalTeardown() {
  try {
    await fs.unlink('storageState.json');
    // eslint-disable-next-line no-console
    console.log('storageState.json deleted after tests.');
  } catch (e) {
    // File might not exist, ignore error
  }
}
