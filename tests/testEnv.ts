import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '../.github/infs_cred.env') });

export function getAuthorizedCredentials(): { username: string; password: string } {
  const username = process.env.INFSNAP_USERNAME;
  const password = process.env.INFSNAP_PASSWORD;
  if (!username || !password) {
    throw new Error('Set INFSNAP_USERNAME and INFSNAP_PASSWORD in secure test configuration.');
  }
  return { username, password };
}
