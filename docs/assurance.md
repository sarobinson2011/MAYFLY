# What an auditor could conclude

**Proposed assurance case, unqualified.** The [physical observations](experiment.md) did not use an enrolled attestation key. This document defines the stronger claim that motivated the experiments.

## Claim

An eligible TPM certifies the identified NULL-primary signing key at a sample called RETIRE. A fresh sample called END, signed by the same pinned attestation key, reports a higher reset count. Under the identity, counter and ordering conditions below, at least one TPM Reset occurred between those samples. If the TPM conforms to the applicable lifetime rules and confinement continues, the original signing capability is thereafter unavailable through its supported interfaces.

The subject is a specific key K and one enrolled TPM T. A computer name, a key label and a certificate expiry date cannot identify that boundary. The relying party is an auditor who accepts the device eligibility policy and the authority of an independent witness W.

## Event and time

Let R and E be the signed RETIRE and END samples. Let r and e be their respective reset counts. Let H denote a single continuous device history. Given an eligible profile, authenticated samples in order, unobfuscated counters and no unaccounted discontinuity or wrap, the argument is

```math
e > r \quad\Longrightarrow\quad \exists u \in (R,E]\ \text{such that}\ \operatorname{Reset}_T(u).
```

With no Reset, the count could stay at its previous value or be cleared to zero. Neither produces a strict increase. A lower or equal count is inconclusive. A rise alone does not give the precise number or instant of the resets.

The [TPM architecture](sources.md#specifications) specifies replacement of the NULL seed on Reset and the lifetime of the corresponding objects and saved contexts. Seed replacement is an **inference from conformance**. No receipt measures the seed. The proposed target is the following implication for every admitted history H and decision record d. Let V be the relying party and k the original signing capability, including any equivalent object restored under a different handle.

```math
\begin{aligned}
\operatorname{Accept}(V,d,H)\ \Longrightarrow\ &\exists u\in(R,E] : \operatorname{Reset}_T(u)\ \land \\
&\forall s\in\operatorname{Reach}(T,H,u),\ \neg\operatorname{CanSign}(T,k,s).
\end{aligned}
```

Reach covers all states from that Reset onwards accessible through supported operations, including arbitrary host requests and retained host files. CanSign means that T can perform a new private signing operation. Replaying a previous signature and signing outside T are excluded. The idealised model excludes forgery and accidental key recurrence. A real deployment would have to justify treating these risks as negligible over an agreed lifetime. Neither observation supplies a numerical bound.

## Evidence chain for an eligible receipt

| Stage | Required checks |
| --- | --- |
| Admission | Establish the device boundary, credential chain, firmware eligibility and enrolment authority independently of host-supplied labels. |
| Enrolment | Bind a fixed, internally generated, restricted Endorsement-hierarchy attestation key A to the enrolled device. Check creation data and parentage, fresh possession and firmware. Pin A and its Qualified Name. |
| CERT | Verify A's signature over the original attestation body, magic, type, signer, fresh challenge, firmware and counters. Recompute K's Name and direct NULL Qualified Name from its raw public area and approved hierarchy. Require the complete internal key template and epoch policy. |
| USE | Verify a fresh transcript-bound challenge signature under that exact K. |
| RETIRE | Verify a second challenged certification of the same K under A. Require the CERT and RETIRE reset counts to agree and lie between 1 and 4,294,967,294 inclusive. Commit the checked transcript before issuing the next unpredictable challenge. |
| END | Check the challenged GetTime signature under the same A, both signed counter structures, firmware fields, the prior transcript binding and a strict increase over RETIRE. |
| Reliance | Require a unique consumed transaction, durable history, current eligibility and no unresolved disagreement or withdrawal. |

The proposed profile uses attestation key attributes `0x00050472` and signing key attributes `0x00040432`. Name checks, hierarchy checks and internal object provenance serve different purposes. No software label can substitute for them.

## Supporting claims and limits

| Obligation | Present status | What remains |
| --- | --- | --- |
| The released messages verify under the included keys | Proven within scope | Anyone can replay these specific signature checks. |
| Same-input recreation changes across the observed restart path | Supported | Two observations on one host. Private inputs and unsigned host measurements limit independent inspection. |
| The signing and attestation keys belong to an eligible device | Unresolved | Hardware enrolment, credential validation, firmware eligibility and an accepted physical boundary. |
| A strict signed counter increase establishes an intervening Reset | Conditional | Same device history and qualified counters. The physical observations used unsigned readings. |
| The original signing operation becomes unavailable through T | Conditional | Conforming lifecycle, effective key confinement, no cloning, rollback or equivalent recovery, and sound cryptography. |
| W gives a fresh and durable ordering | Unresolved | Independent operation, protected state, dispute handling and review of the complete physical path. |
| A public archive alone establishes the whole claim | Unsupported | The proposed enrolment and chronology depend on a trusted participant. |

An endorsement certificate provides an identity basis. A firmware version helps select an eligibility policy. Neither establishes that a particular execution conformed to the specification.

## Who can verify what?

The proposed enrolment uses a restricted HMAC key supplied by the verifier to authenticate creation of the attestation key. The witness knows the MAC secret. An outsider cannot attribute a valid MAC exclusively to a TPM, even if given the spent secret later.

1. **Enrolment witness.** A participant can verify the MAC directly and account for issuance, freshness and ordering.
2. **Independent auditor relying on the witness.** Given the full prospective receipt, the auditor can verify public signatures, Names, commitments and counter relationships. The auditor still relies on the witness for the binding to a genuine device and the issuance history.
3. **Outsider trusting no witness.** The proposed receipt cannot establish the complete claim in this model. A signature over a witness report authenticates its author. It does not turn shared-secret evidence into publicly attributable evidence.

The historical files provide a smaller subset than any of these prospective receipts. In particular they contain no AK signatures.

## Decision discipline

Reject invalid signatures, inconsistent bindings, replayed challenges and wrong profiles. Withhold a positive decision when evidence is incomplete, continuity is uncertain or the counter does not establish the required event. A later valid signature by the exact original key over an independently ordered, unpredictable challenge first issued after acceptance would contradict the retirement claim. Preserve the record and withdraw reliance pending review.

The claim excludes universal erasure, proof of never having been copied, invalidation of earlier signatures, suppression of previously produced outputs and caller attribution. A public epoch policy alone does not tell an auditor which process requested a signature.
