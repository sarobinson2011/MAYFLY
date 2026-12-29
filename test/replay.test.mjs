import assert from 'node:assert/strict';
import test from 'node:test';
import { loadExtract, replay } from '../tools/replay.mjs';

const lastByteChanged = value => value.slice(0, -2) + (value.endsWith('00') ? '01' : '00');

for (const [window, fingerprints] of [
  ['h2-v2', ['09fe407a7947', '09fe407a7947', 'a42e886dc597', 'bbdd879a29bb']],
  ['h3-v1', ['f3fc29166286', 'f3fc29166286', '5fe33aadc950', 'b5e142f62621']],
]) {
  test(window + ' reproduces the recorded public results', () => {
    assert.deepEqual(replay(loadExtract(window), window), { signatures: 3, fingerprints });
  });

  const rejects = (description, edit, reason) => test(window + ' rejects ' + description, () => {
    const row = loadExtract(window);
    edit(row.legs, row);
    assert.throws(() => replay(row, window), reason);
  });
  rejects('a missing control', legs => legs.pop(), /four legs/);
  rejects('a different trial', (_, row) => { row.trial = lastByteChanged(row.trial); }, /invalid ECDSA/);
  rejects('a changed challenge', legs => { legs[0].challenge = lastByteChanged(legs[0].challenge); }, /invalid ECDSA/);
  rejects('an invalid signature', legs => { legs[3].signature = lastByteChanged(legs[3].signature); }, /invalid ECDSA/);
  rejects('a different Qualified Name', legs => { legs[2].readPublic = lastByteChanged(legs[2].readPublic); }, /Qualified Name/);
  rejects('an inconsistent Name', legs => {
    const bytes = Buffer.from(legs[0].readPublic, 'hex');
    bytes[157] ^= 1; // final byte of the first Name
    legs[0].readPublic = bytes.toString('hex');
  }, /Name mismatch/);
  rejects('a retained original point', legs => { legs[2].readPublic = legs[0].readPublic; }, /Name relationship/);
  rejects('an unexpected signature on leg three', legs => { legs[2].signature = legs[0].signature; }, /record shape/);
  rejects('a reordered pair', legs => { [legs[0], legs[1]] = [legs[1], legs[0]]; }, /leg order/);
  rejects('a malformed TPM2B', legs => { legs[0].readPublic = '0000' + legs[0].readPublic.slice(4); }, /TPM2B/);
}
