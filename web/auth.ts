import fs from 'node:fs';
import NextAuth from 'next-auth';
import yml from 'yaml';

export type User = {
  name: string;
  email: string;
  officer?: boolean;
};

export type Key = {
  name: string;
  key: string;
  exp: number;
};

export const parseUserConfig = (): User[] | null => {
  const path = './config/users.yml';
  if (fs.existsSync(path)) {
    const data = yml.parse(path);
    if (data?.users) {
      return data.users;
    }
  }
  return null;
};

export const parseKeyConfig = (): Key[] | null => {
  const path = './config/keys.yml';
  if (fs.existsSync(path)) {
    const data = yml.parse(path);
    if (data?.keys) {
      return data.keys;
    }
  }
  return null;
};

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [],
});
