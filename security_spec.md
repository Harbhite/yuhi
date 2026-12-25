# UI'SU Administrative OS — Security Specification

## Data Invariants
1. A `UserProfile` cannot assign an elevated role during creation unless the caller's verified token email matches the bootstrapped administrator (`theharbystud@gmail.com`).
2. `WelfareTicket` documents belong strictly to `ownerId == request.auth.uid`; only the owner or an authorized officer may read them, and only officers/admins may mutate `status` or `assignedDesk`.
3. `UnionMemo` drafts can only be created/read by officers; only executives or admins may sign or dispatch them.
4. `TreasuryEntry` disbursements require dual-signatory separation: `approvedBy != createdBy` for non-admin approvers, and amounts cannot be altered post-creation.
5. `PollVoteRecord` enforces one ballot per student per poll via composite key `${pollId}_${uid}`.
6. `AuditLog` is strictly append-only (`update`/`delete` forbidden).
7. Every document write enforces `request.time` server timestamps and exact `hasOnly` / `hasAll` key allowlists.

## Adversarial Test Cases ("Dirty Dozen")
1. **Self-Role Escalation**: Student attempts `create /users/{uid}` with `role: "admin"` → DENIED.
2. **Role Tampering**: Student attempts `update /users/{uid}` changing `role` to `"treasurer"` → DENIED.
3. **Spoofed Email Claim**: Unverified user (`email_verified: false`) presenting admin email → DENIED.
4. **Shadow Field Injection**: Creating a `welfareTickets` doc with extra `isPriority: true` key → DENIED.
5. **Cross-Owner Ticket Read**: Student A tries to `get` or `list` Student B's welfare ticket → DENIED.
6. **Client Timestamp Forgery**: Creating a memo with a backdated `createdAt` instead of `serverTimestamp()` → DENIED.
7. **Self-Approval Disbursement**: Officer creates `treasuryLedger` entry and attempts to set `approvedBy` to their own UID → DENIED.
8. **Amount Mutation**: Officer edits `amountNgn` on an existing pending treasury entry → DENIED.
9. **Double Voting**: Student tries to create `pollVotes/poll1_otherUid` with a spoofed `voterId` → DENIED.
10. **Audit Log Deletion**: Admin or officer attempts to `delete` or `update` an `auditLogs` entry → DENIED.
11. **Terminal State Bypass**: Non-admin officer tries to reopen a `Resolved` ticket or `Dispatched` memo → DENIED.
12. **ID Poisoning**: Creating any document with a 200-char ID or invalid characters (`../bad`) → DENIED.
