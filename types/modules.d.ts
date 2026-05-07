declare module 'jsonwebtoken' {
  export function sign(payload: object, secret: string, options?: { expiresIn?: string }): string;
  export function verify(token: string, secret: string): object | string;
}

declare module 'bcryptjs' {
  export function hashSync(password: string, rounds: number): string;
  export function compareSync(password: string, hash: string): boolean;
}
