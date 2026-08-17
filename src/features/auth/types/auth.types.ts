export type LoginCredentials = {
email: string;
password: string;
};

export type LoginResponse = {
accessToken: string;
refreshToken: string;
user: User;
};

export type User = {
id: string;
name: string;
email: string;
};

export type AuthStatus =
  | {
status: 'loading';
user: null;
}
  | {
status: 'authenticated';
user: User;
}
  | {
status: 'unauthenticated';
user: null;
};