# Source guide

Selected references used in the assessment. The TPM documents identify the historical specification baseline. A reference to a standard does not certify a specific device.

## Specifications

- [TCG · TPM 2.0 Library 1.38, Part 1](https://cdn.trustedcomputinggroup.org/production/TPM_Rev_2_0_Part_1_Architecture_01_38_425d4a82aa.pdf) — NULL seed, lifetime, saved contexts, Qualified Name and resetCount. Section 19.7.7.2 describes PolicyNV as an immediate assertion.
- [TCG · TPM 2.0 Library 1.38, Part 2](https://cdn.trustedcomputinggroup.org/production/TPM_Rev_2_0_Part_2_Structures_01_38_213d66fde1.pdf) — Object attributes, clock information and attestation structures.
- [TCG · TPM 2.0 Library 1.38, Part 3](https://cdn.trustedcomputinggroup.org/production/TPM_Rev_2_0_Part_3_Commands_01_38_f1ed38ee7e.pdf) — Certification, GetTime, Sign and policy commands. Section 31.16 covers NV_Certify.
- [TCG · 1.38 errata, v1.16](https://cdn.trustedcomputinggroup.org/production/TPM_2_0_Library_Spec_1_38_Errata_1_16_PUBLISH_fb27bc10a4.pdf) — Corrections to the historical specification. These cannot establish behaviour of installed firmware.
- [TCG · EK Credential Profile 2.7](https://medias.cdn.trustedcomputinggroup.org/production/TCG_EK_Credential_Profile_for_TPM_Family_2_0_Level_0_Version_2_7_Pub_cafa3d55b0.pdf) — Endorsement credentials, public key templates and storage.
- [TCG · EK-Based Key Attestation with TPM Firmware, v1](https://medias.cdn.trustedcomputinggroup.org/production/EK_Based_Key_Attestation_with_TPM_Firmware_Version_Version_1_Pub_3ba34ced99.pdf#page=5) — Verifier-generated restricted HMAC key and attestation of the AK and firmware.
- [IETF · RFC 9334, RATS Architecture](https://www.rfc-editor.org/rfc/rfc9334.html) — Evidence, appraisal, freshness and relying-party roles.

## Deployed mechanisms

- [Linux kernel · TPM Security](https://kernel.org/doc/html/latest/security/tpm/tpm-security.html) — Reset-sensitive NULL state and key certification in Linux.
- [Apple Platform Security · Car key security in iOS](https://support.apple.com/en-gb/guide/security/secf64471c16/web) — Signed car-key termination attestation.
- [Android · IdentityCredential API](https://developer.android.com/reference/android/security/identity/IdentityCredential) — Challenge-bound proof of deletion for an identity credential.
- [AOSP · IIdentityCredential, pinned revision](https://android.googlesource.com/platform/hardware/interfaces/%2B/4965e27b867b3adf3b68d99450d7a8aa96b07f56/identity/aidl/android/hardware/identity/IIdentityCredential.aidl) — Interface contract for deletion with a challenge.
- [Sigstore · Keyless signing overview](https://docs.sigstore.dev/cosign/signing/overview/) — Short-lived certificates, ephemeral signing keys and the transparency log.
- [Google Cloud · Verify Cloud HSM attestations](https://docs.cloud.google.com/kms/docs/attest-key) — Key origin and attestation verification.
- [Google Cloud · Destroy and restore key versions](https://docs.cloud.google.com/kms/docs/destroy-restore) — Scheduled destruction, recovery periods and lifecycle state.
- [AWS · CloudHSM backups](https://docs.aws.amazon.com/cloudhsm/latest/userguide/manage-backups.html) — Backup and recovery considerations.

## Research

- [Hao, Clarke & Zorzo · Deleting Secret Data with Public Verifiability](https://repositorio.pucrs.br/dspace/bitstream/10923/22151/2/Deleting_Secret_Data_with_Public_Verifiability.pdf#page=1) — Public verification of secret-data deletion and a Java Card prototype.
- [de Oliveira Nunes et al. · PURE](https://sprout.ics.uci.edu/projects/attestation/papers/pure.pdf#page=1) — Remote attestation of update, reset and erasure in embedded devices.
- [Broadbent & Islam · Quantum encryption with certified deletion](https://arxiv.org/abs/1910.03551) — Deletion evidence for quantum ciphertext.
- [Kitagawa, Morimae & Yamakawa · A Simple Framework for Secure Key Leasing](https://arxiv.org/abs/2410.03413) — Quantum signing keys and classical revocation as a conceptual comparison.
