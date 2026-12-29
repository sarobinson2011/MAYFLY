// Offline replay of the public subset of two MAYFLY observations.
// No device access. The caller supplies a parsed extract, never an authorisation value.
import assert from 'node:assert/strict';
import { createHash, createPublicKey, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const domains = new Map([
  ['h2-v2', 'MAYFLY/H2/Huawei/v2'],
  ['h3-v1', 'MAYFLY/H3/Huawei/v1'],
]);
const sha256 = bytes => createHash('sha256').update(bytes).digest();
const hex = bytes => bytes.toString('hex');
const sha256Alg = Buffer.from('000b', 'hex');
const nullHierarchy = Buffer.from('40000007', 'hex');

function decode(value, length) {
  assert.equal(typeof value, 'string');
  assert.equal(value.length, length * 2, 'unexpected field length');
  const bytes = Buffer.from(value, 'hex');
  assert.equal(hex(bytes), value, 'expected canonical lower-case hex');
  return bytes;
}

function exactFields(object, fields) {
  assert.deepEqual(Object.keys(object).sort(), [...fields].sort(), 'unexpected record shape');
}

// These are the exact encodings in the two published extracts. Other TPM profiles
// and alternative encodings of the same ECC integer are outside this replay.
function reader(bytes) {
  let offset = 0;
  function take(n) {
    assert(offset + n <= bytes.length, 'truncated byte string');
    const value = bytes.subarray(offset, offset + n);
    offset += n;
    return value;
  }
  return {
    take,
    expect: expected => assert.equal(hex(take(expected.length / 2)), expected, 'unexpected field'),
    sized(n) {
      assert.equal(take(2).readUInt16BE(), n, 'unexpected TPM2B length');
      return take(n);
    },
    end: () => assert.equal(offset, bytes.length, 'trailing bytes'),
  };
}

function readPublic(value) {
  const wire = reader(decode(value, 194));
  const raw = wire.sized(120);
  const name = wire.sized(34);
  const qualified = wire.sized(34);
  wire.end();
  const fields = reader(raw);
  fields.expect('0023000b00040432'); // ECC, SHA-256, exact signing attributes
  const policy = fields.sized(32);
  fields.expect('00100018000b00030010'); // NULL symmetric, ECDSA/SHA-256, P-256, NULL KDF
  const x = fields.sized(32);
  const y = fields.sized(32);
  fields.end();
  assert.deepEqual(name, Buffer.concat([sha256Alg, sha256(raw)]), 'Name mismatch');
  const ancestry = sha256(Buffer.concat([nullHierarchy, name]));
  assert.deepEqual(qualified, Buffer.concat([sha256Alg, ancestry]), 'Qualified Name mismatch');

  const point = Buffer.concat([Buffer.of(4), x, y]);
  const key = createPublicKey({
    format: 'jwk',
    key: { kty: 'EC', crv: 'P-256', x: x.toString('base64url'), y: y.toString('base64url') },
  });
  return { name, point, policy, key };
}

function checkSignature(key, message, value) {
  const signature = reader(decode(value, 72));
  signature.expect('0018000b'); // TPMT_SIGNATURE, ECDSA with SHA-256
  const pair = Buffer.concat([signature.sized(32), signature.sized(32)]);
  signature.end();
  assert(verify('sha256', message, { key, dsaEncoding: 'ieee-p1363' }, pair),
         'invalid ECDSA signature');
}

export function replay(record, window) {
  assert(domains.has(window), 'unknown experiment');
  exactFields(record, ['window', 'trial', 'legs']);
  assert.equal(record.window, window);
  assert(Array.isArray(record.legs) && record.legs.length === 4, 'expected four legs');
  const trial = decode(record.trial, 32);
  const seen = new Set([record.trial]);
  const points = new Set();
  const fingerprints = [];
  let first, count = 0;

  for (const [index, leg] of record.legs.entries()) {
    const number = index + 1;
    const signed = number !== 3;
    exactFields(leg, signed ? ['leg', 'readPublic', 'challenge', 'signature'] : ['leg', 'readPublic']);
    assert.equal(leg.leg, number, 'unexpected leg order');
    const pub = readPublic(leg.readPublic);
    if (number === 1) first = pub;
    assert.equal(first.policy.equals(pub.policy), number <= 3, 'unexpected policy relationship');
    assert.equal(first.name.equals(pub.name), number <= 2, 'unexpected Name relationship');
    assert.equal(points.has(hex(pub.point)), number === 2, 'unexpected point relationship');
    points.add(hex(pub.point));
    fingerprints.push(hex(sha256(pub.point)).slice(0, 12));

    // No signature was requested in leg 3. This file cannot authenticate the reason.
    if (!signed) continue;
    const challenge = decode(leg.challenge, 32);
    assert(!seen.has(leg.challenge), 'repeated challenge');
    seen.add(leg.challenge);
    const message = Buffer.concat([
      Buffer.from(domains.get(window), 'ascii'), trial, Buffer.of(number), pub.name, challenge,
    ]);
    checkSignature(pub.key, message, leg.signature);
    count++;
  }
  return { signatures: count, fingerprints };
}

export function loadExtract(window) {
  assert(domains.has(window));
  const url = new URL('../evidence/' + window + '.json', import.meta.url);
  return JSON.parse(readFileSync(url, 'utf8'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const window of domains.keys()) {
    const { signatures, fingerprints } = replay(loadExtract(window), window);
    console.log(window, '| signatures', signatures, '| point fingerprints', fingerprints.join(' '));
  }
  console.log('Public subset matched. TPM provenance and retirement remain unverified.');
}
