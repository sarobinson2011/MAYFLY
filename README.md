# MAYFLY

Can an auditor tell when a particular TPM 2.0 signing key has become unusable through the TPM that created it?

**Research status — parked before L3.** On one platform, two ordinary warm restarts reproduced the expected behaviour of a NULL-hierarchy primary. No physical machine produced an authenticated retirement receipt. L3 is the project's proposed assurance target.

## What happened

Three attended windows on the same platform yielded two completed transitions. The first window expired before restart. In both completed windows the host reported a single increment of the TPM reset counter.

| Check | Before restart | After restart |
| --- | --- | --- |
| Original creation inputs | Same public point twice | Different point |
| Fresh evaluation of the original epoch policy | Allowed signing twice | Refused at the counter comparison |
| New policy for the current epoch | — | Signing succeeded |

The old-policy refusal occurred **before** any signing request in that leg. It cannot demonstrate that the old private key was destroyed. A second platform passed same-boot checks only.

## Replay the published evidence

The replay uses built-in modules only and was checked on Node.js 24. From the repository root run

```sh
node tools/replay.mjs
node --test test/replay.test.mjs
```

The replay reads two local JSON files. It needs no TPM, elevated permissions, network connection or installed npm packages. It checks the encoded public areas, Names, Qualified Names, point relationships and six ECDSA signatures. The short fingerprints below are for visual comparison. The program compares the full points.

```text
h2-v2 | signatures 3 | point fingerprints 09fe407a7947 09fe407a7947 a42e886dc597 bbdd879a29bb
h3-v1 | signatures 3 | point fingerprints f3fc29166286 f3fc29166286 5fe33aadc950 b5e142f62621
Public subset matched. TPM provenance and retirement remain unverified.
```

**What you can check independently.** The signed test messages verify under the included public keys. The files alone cannot establish the origin of those keys, a restart, the state of a counter or loss of a signing capability.

## Research record

- [Experiment and results](docs/experiment.md) covers both platforms, all three lifecycle windows and the distinction between a host restart and a TPM Reset.
- [Public evidence format](evidence/README.md) documents the signed bytes, the checks and the omissions.
- [Conditional assurance case](docs/assurance.md) explains the proposed receipt, who would have to be trusted and why the event ordering matters.
- [Prior art and decision](docs/decision.md) compares existing approaches and sets out what would justify revisiting the work.
- [Sources](docs/sources.md) links the underlying specifications, research and product documentation.

This public snapshot includes the offline replay and selected public fields from the original trials. Device inventories, operator records, authorisation material, privileged host tools and raw archives remain private. There is no live retirement service or hardware test runner in this repository.

## Licence

MAYFLY is available under the [MIT License](LICENSE).
