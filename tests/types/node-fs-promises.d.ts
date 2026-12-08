declare module 'node:fs/promises' {
  export function readFile(path: string, encoding: 'base64' | 'utf8'): Promise<string>
}
