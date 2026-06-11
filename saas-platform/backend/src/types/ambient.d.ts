declare module 'bcryptjs' {
  export function hashSync(password: string, saltOrRounds: number): string;
  export function compareSync(password: string, hash: string): boolean;
  export function hash(password: string, saltOrRounds: number): Promise<string>;
  export function compare(password: string, hash: string): Promise<boolean>;
}

declare module 'jsonwebtoken' {
  export function sign(payload: object, secret: string, options?: object): string;
  export function verify(token: string, secret: string, callback?: (err: any, decoded: any) => void): any;
  export function decode(token: string, options?: object): any;
}

declare module 'cors' {
  interface CorsOptions {
    origin?: boolean | string | RegExp | ((origin: string, callback: (err: any, allow?: boolean) => void) => void);
    methods?: string[];
    credentials?: boolean;
  }
  function cors(options?: CorsOptions): any;
  export = cors;
}

declare module 'compression' {
  function compression(options?: any): any;
  export = compression;
}