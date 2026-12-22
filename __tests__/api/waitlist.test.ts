/** @jest-environment node */
import { NextRequest } from 'next/server';
import sgMail from '@sendgrid/mail';
import { POST } from '@/app/api/waitlist/route';

jest.mock('@sendgrid/mail', () => ({
  __esModule: true,
  default: { setApiKey: jest.fn(), send: jest.fn() },
}));

const send = sgMail.send as jest.Mock;
const fetchMock = jest.fn();
const valid = {
  name: 'Sam Lee',
  email: 'Sam@Example.com',
  role: 'recruiter',
  interest: '',
  consent: true,
};
const post = (body: unknown) =>
  POST(
    new NextRequest('http://localhost/api/waitlist', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    })
  );

beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = fetchMock;
  fetchMock.mockReset().mockResolvedValue(new Response(null, { status: 201 }));
  send.mockReset().mockResolvedValue([]);
  process.env.WAITLIST_SUPABASE_URL = 'https://db.test';
  process.env.WAITLIST_SUPABASE_KEY = 'key';
  process.env.SENDGRID_API_KEY = 'SG.test';
});

test('stores a normalised sign-up and notifies support', async () => {
  expect((await post(valid)).status).toBe(200);
  expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
    ...valid,
    email: 'sam@example.com',
    interest: null,
  });
  expect(send).toHaveBeenCalledTimes(1);
});

test.each([
  ['no name', { ...valid, name: ' ' }],
  ['bad email', { ...valid, email: 'nope' }],
  ['no consent', { ...valid, consent: false }],
  ['long message', { ...valid, interest: 'x'.repeat(1001) }],
  ['null body', null],
  ['malformed JSON', '{'],
])('rejects %s without saving', async (_label, body) => {
  expect((await post(body)).status).toBe(400);
  expect(fetchMock).not.toHaveBeenCalled();
  expect(send).not.toHaveBeenCalled();
});

test('drops honeypot submissions silently', async () => {
  expect((await post({ ...valid, website: 'spam' })).status).toBe(200);
  expect(fetchMock).not.toHaveBeenCalled();
  expect(send).not.toHaveBeenCalled();
});

test('a repeat email succeeds without a second notification', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 409 }));
  expect((await post(valid)).status).toBe(200);
  expect(send).not.toHaveBeenCalled();
});

test('still succeeds when stored but the notification fails', async () => {
  send.mockRejectedValue(new Error('down'));
  expect((await post(valid)).status).toBe(200);
});

test('falls back to email when no database is configured', async () => {
  delete process.env.WAITLIST_SUPABASE_URL;
  expect((await post(valid)).status).toBe(200);
  expect(fetchMock).not.toHaveBeenCalled();
  expect(send).toHaveBeenCalledTimes(1);
});

test('reports an error when both database and email fail', async () => {
  fetchMock.mockRejectedValue(new Error('down'));
  send.mockRejectedValue(new Error('down'));
  expect((await post(valid)).status).toBe(503);
});
