# Experiment and results

## Question and scope

The experiment asked whether the ordinary restart path on one computer produces the **observable pattern** expected when a TPM Reset ends the lifetime of a NULL-hierarchy primary. A primary is a key created directly under a hierarchy. Repeating the same creation inputs under the same seed provides a useful control.

A user selecting Restart in the operating system does not, on its own, classify the TPM transition. In TPM terminology Reset, Restart and Resume have different meanings. The [TCG architecture](sources.md#specifications) assigns a new random NULL seed to Reset. The experiment could observe public outputs and host-reported counters. It could not observe the seed.

## Scope by stage

| Stage | Observation | Limit |
| --- | --- | --- |
| Simulator | Policy calculations, object handling, attestation sequencing and receiver controls exercised in software | The simulator state was controlled by its host. The two-machine witness reached preflight only. |
| H1 | Two platforms completed same-boot functional checks, one with a discrete TPM and one with a reported firmware TPM | An earlier attempt on the discrete device ended at property validation before key creation. The lifecycle transition on that platform remains inconclusive. |
| H2 | First completed lifecycle observation on the firmware TPM path | One earlier window expired without a transition. |
| H3 | Repeated the observation on the same host, reported firmware and harness | A repeatability check. Both runs share sources of error. |
| H4 | Accepted the NULL-primary lifecycle primitive for this warm-restart path | End-to-end hardware attestation remains untested. |

The platform labels describe the inventory. Neither device's provenance was established by credential-based enrolment for this experiment.

## All lifecycle windows

| Window | Action | Host-reported change | Result |
| --- | --- | --- | --- |
| H2 v1 | Window and its renewal expired before restart | No transition | Inconclusive |
| H2 v2 | One ordinary warm restart | resetCount +1, restartCount 0 at POST | Supporting observation |
| H3 v1 | One ordinary warm restart | resetCount +1, restartCount 0 at POST | Same-platform reproduction |

The end count of H2 v2 equalled the starting count of H3 v1. A distinct trial and policy commitment were used for each window. Point equality is a **within-window** comparison. Power-off, suspend and hibernation are outside these results.

## Four legs in each completed window

| Leg | Creation and policy | Result | Public check |
| --- | --- | --- | --- |
| 1 | Original epoch and template | First test signature | Verify Name, point and signature |
| 2 | Repeat original inputs in the same boot | Same key, different challenge | Compare full public point and verify second signature |
| 3 | Repeat original inputs after restart | Different point. Fresh original epoch comparison returned `0x00000126` at `TPM2_PolicyCounterTimer` | Check public structure and point change. No signed response proves the refusal. |
| 4 | Change the epoch policy to the current count | Current signing control succeeded | Check changed policy and verify signature |

Leg 3 is the important comparison. Changing the template in the same step as changing the epoch would introduce another explanation for a different point. Leg 4 checks that the signing path was still usable. The reported refusal was a policy comparison result. No failed signature request or missing response was treated as evidence of loss.

The recorded policy starts with an ordered `PolicyOR` digest list containing the zero digest and a run commitment. It then compares the reset counter with the original epoch and restricts use to Sign. Each comparison here used a fresh session. The experiment says nothing about an already satisfied session whose predicate later changes.

## Evidence boundary

Each completed window recorded 38 submissions before restart and 33 afterwards. The original offline review reconstructed 67 of the 71 requests per window. The four creation requests per window included private test authorisation material. Equality of the original creation inputs rests on a local byte comparison and digests in records anchored to a paper copy before restart. A paper anchor helps identify the prior record. It does not authenticate a TPM.

The [public extracts](../evidence/README.md) are smaller than those review records. A reader can check the relationships among the public bytes. Host-reported counters, the refusal code, the physical sequence and the equality of the private input bytes remain reported observations. No endorsement credential, attestation key or independently authenticated counter sample is presented here.
