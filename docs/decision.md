# Why the research is parked

**Decision of 29 December 2026.** Retain the observed result and defer a full assurance build. The missing evidence that matters most is a relying party with a decision that would change if this particular receipt existed.

## The strongest case for proceeding

Consider an organisation that already operates an eligible fleet of TPMs, can schedule a restart at the end of a signing ceremony and has an independent auditor. It might value a record of the end of a device-specific capability even when ordinary expiry would stop relying parties accepting signatures. A standard TPM interface might avoid a new application for a dedicated secure element.

That benefit depends on qualifying the device, credential route and firmware. It also requires an accountable witness and a plan for occasions when the event cannot be established. Neither platform in this study qualified for the full path. The discrete platform's lifecycle result remains inconclusive. The other platform supplied the two observations, with provenance unresolved.

## Existing work and substitutes

| Comparison | What it already addresses | Remaining distinction |
| --- | --- | --- |
| Apple car keys and Android IdentityCredential | Signed statements about credential termination or deletion | Strong precedents for the claim class. MAYFLY asks about one enrolled TPM's reset-bound signing capability. |
| Linux TPM NULL hierarchy | Reset-sensitive keys and certification | Demonstrates practical use of the lifecycle rule. A post-retirement receipt requires additional ordering and identity evidence. |
| Short-lived certificates and revocation | When relying parties should accept signatures | Often sufficient. They can change acceptance while a signing operation remains available. |
| HSM lifecycle management | Attested origin, controlled destruction and recovery processes | A managed service may already satisfy the audit requirement. Recovery and backup policy determine the scope of retirement. |
| Certified NV state with a policy gate | An auditor could inspect a certified counter and reason about newly evaluated policies | PolicyNV is assessed at assertion time. A counter reading alone does not account for outstanding authorisations or in-flight work. Immediate equivalence remains unestablished. |
| Verifiable deletion and remote erasure research | Public evidence about protected data or device state under explicit assumptions | The object, adversary and trusted boundary differ. Quantum certified deletion uses a different physical model. |

The [source guide](sources.md) identifies primary references. This work establishes no priority claim or general theoretical novelty. Its narrow research value is the separation of same-input recreation, a fresh policy refusal, the current signing control and the additional conditions needed for an auditor to rely on them.

## What would change the decision?

1. **Demand.** A named relying party identifies a real decision for which expiry, revocation, a governed policy or an HSM is inadequate. Alternatively, a research sponsor identifies a bounded comparison whose negative outcome would still be useful.
2. **Trust.** That party accepts an eventual device-specific conclusion, an accountable witness, a stated rate of inconclusive outcomes and the operational cost of a Reset.
3. **Eligibility.** An exact hardware and firmware profile has a documented credential path, vendor coverage of relevant advisories, a non-migrating boundary and credible recovery and continuity controls.

Another warm restart would answer none of these questions.
