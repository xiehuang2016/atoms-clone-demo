declare module 'node:http' {
  type TestRequest = {
    url?: string
  }

  type TestResponse = {
    writeHead(statusCode: number, headers?: Record<string, string>): TestResponse
    end(body?: string): void
  }

  type TestServer = {
    listen(port: number, host: string, callback: () => void): void
    address(): { port: number } | string | null
    close(callback: (error?: Error) => void): void
  }

  export function createServer(handler: (request: TestRequest, response: TestResponse) => void): TestServer
}
