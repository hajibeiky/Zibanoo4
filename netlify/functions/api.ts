import express from 'express';
import { Readable } from 'node:stream';
import { createApiRouter } from '../../server/app.ts';

interface NetlifyEvent {
  httpMethod?: string;
  path?: string;
  rawQuery?: string;
  headers?: Record<string, string | undefined>;
  body?: string | null;
  isBase64Encoded?: boolean;
}

interface NetlifyResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

// Lightweight adapter so the exact same Express /api router runs in Netlify Functions
const app = express();
app.set('trust proxy', 1);
app.use('/.netlify/functions/api', createApiRouter());
app.use('/api', createApiRouter());
app.use('/', createApiRouter());

export const handler = async (event: NetlifyEvent): Promise<NetlifyResponse> => {
  return new Promise((resolve) => {
    const reqHeaders: Record<string, string> = {};
    for (const [k, v] of Object.entries(event.headers || {})) {
      if (typeof v === 'string') reqHeaders[k.toLowerCase()] = v;
    }

    const rawBody = event.body
      ? event.isBase64Encoded
        ? Buffer.from(event.body, 'base64')
        : Buffer.from(event.body, 'utf8')
      : Buffer.alloc(0);

    const qs = event.rawQuery ? `?${event.rawQuery}` : '';
    const targetUrl = `${event.path || '/'}${qs}`;

    const mockReq = new Readable({
      read() {
        if (rawBody.length > 0) this.push(rawBody);
        this.push(null);
      },
    }) as any;

    mockReq.url = targetUrl;
    mockReq.originalUrl = targetUrl;
    mockReq.method = event.httpMethod || 'GET';
    mockReq.headers = reqHeaders;
    mockReq.ip = reqHeaders['x-forwarded-for'] || 'netlify';

    const chunks: Buffer[] = [];
    const resHeaders: Record<string, string> = {};
    let statusCode = 200;

    const mockRes: any = {
      statusCode: 200,
      setHeader(name: string, value: string | string[]) {
        resHeaders[name.toLowerCase()] = Array.isArray(value) ? value.join(', ') : String(value);
        return mockRes;
      },
      getHeader(name: string) {
        return resHeaders[name.toLowerCase()];
      },
      removeHeader(name: string) {
        delete resHeaders[name.toLowerCase()];
      },
      status(code: number) {
        statusCode = code;
        mockRes.statusCode = code;
        return mockRes;
      },
      json(data: unknown) {
        resHeaders['content-type'] = 'application/json; charset=utf-8';
        mockRes.end(JSON.stringify(data));
        return mockRes;
      },
      send(data: unknown) {
        if (Buffer.isBuffer(data)) {
          mockRes.end(data);
        } else if (typeof data === 'object') {
          return mockRes.json(data);
        } else {
          mockRes.end(String(data ?? ''));
        }
        return mockRes;
      },
      write(chunk: Buffer | string) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        return true;
      },
      end(chunk?: Buffer | string) {
        if (chunk) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }
        const bodyBuf = Buffer.concat(chunks);
        resolve({
          statusCode: mockRes.statusCode || statusCode,
          headers: resHeaders,
          body: bodyBuf.toString('utf8'),
        });
      },
    };

    app(mockReq, mockRes);
  });
};
