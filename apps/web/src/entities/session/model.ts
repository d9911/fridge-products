export type User = { id: number; name: string; email: string; isAdmin: boolean };
export type Credentials = { email: string; password: string };
export type Registration = Credentials & { name: string };
