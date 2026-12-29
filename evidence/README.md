# Public evidence format

[h2-v2.json](h2-v2.json) and [h3-v1.json](h3-v1.json) contain selected fields from two completed test runs, with binary values encoded in lower-case hexadecimal. No fields were regenerated to make the signatures verify.

- `window` selects a fixed domain string in the replay.
- `trial` is the 32-byte public trial value.
- `legs` is an ordered array of four objects. Each includes the leg number and the response parameters of ReadPublic. Legs 1, 2 and 4 also include a 32-byte public challenge and a signature.
- Leg 3 has no signature field. The original host reported a policy refusal before Sign. Absence of a field cannot prove the refusal.

## Encodings

All integers in the TPM encodings are big-endian. Each `readPublic` contains three two-byte length-prefixed fields. Their contents are a 120-byte TPMT_PUBLIC, a 34-byte Name and a 34-byte Qualified Name. The replay accepts the exact field widths observed in these extracts.

| Field | Expected value |
| --- | --- |
| Object type and name algorithm | ECC and SHA-256 |
| Attributes | `0x00040432` — fixedTPM, fixedParent, sensitiveDataOrigin, noDA and sign |
| authPolicy | 32 bytes, equal across legs 1–3 and different in leg 4 |
| Parameters | NULL symmetric, ECDSA/SHA-256, NIST P-256, NULL KDF |
| Unique point | Two sized, 32-byte coordinates |

The Name is `000b || SHA256(TPMT_PUBLIC)`. The direct NULL-primary Qualified Name is `000b || SHA256(40000007 || Name)`. The constants represent hex bytes and `||` means concatenation. Outer size prefixes are excluded. These are consistency calculations on supplied bytes. There is no signed certification of ancestry in this extract.

## Signed message

| Window | Fixed ASCII domain |
| --- | --- |
| h2-v2 | `MAYFLY/H2/Huawei/v2` |
| h3-v1 | `MAYFLY/H3/Huawei/v1` |

The original ASCII domains must be preserved for verification. They carry no proof of hardware identity. The message is the following byte concatenation, with no separator, length prefix or trailing newline.

```text
domain || trial[32] || leg[1] || Name[34] || challenge[32]
```

The signature is TPMT_SIGNATURE with scheme `0018`, hash `000b`, then two length-prefixed 32-byte integers. The replay verifies ECDSA with SHA-256 over the message using the public point from that leg. The display fingerprint is the first 12 hex digits of SHA-256 over `04 || x || y`.

## What remains outside the replay

The numeric counters, comparison result, creation authorisations, host records and underlying policy inputs are omitted. The replay checks relationships among the policy digests. It does not reconstruct their derivation. Anyone controlling the whole input could substitute a self-consistent software-generated history. The checksums identify the published extracts within a trusted revision. They are not signatures by a device.

On systems with GNU coreutils, check the two files from the root of this repository with `sha256sum -c SHA256SUMS`.
