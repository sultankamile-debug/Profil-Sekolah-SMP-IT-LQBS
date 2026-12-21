# Security Specification — SMP IT Lampung Qur'anic Boarding School

## 1. Data Invariants
1. Default-deny catch-all at the top of `firestore.rules`.
2. Public catalog collections (`settings`, `gallery`, `news`, `achievements`, `testimonials`) are world-readable for school profile visitors and strictly writable only by verified admins (`isAdmin()`).
3. `registrations` contains applicant and parent PII (`studentName`, `birthPlace`, `birthDate`, `parentName`, `whatsapp`, `address`). Anonymous/public visitors may ONLY `create` a strictly validated document with `status == 'baru'` and server timestamps (`createdAt == request.time`, `updatedAt == request.time`). Reading, listing, updating, and deleting `registrations` is strictly restricted to `isAdmin()`.
4. `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` AND either:
   - exact match against the bootstrapped admin email (`sultankamile@gmail.com`), OR
   - existence of `/admins/$(request.auth.uid)`.
5. Every string field enforces `.size() <= MAX` matching `firebase-blueprint.json`. Every bounded array enforces `.size() <= MAX`. Every document ID on single-doc operations enforces `isValidId()`.
6. Every `update` block begins with its `isValid[Entity]` helper and verifies immutable fields (`createdAt == existing().createdAt`).

## 2. Adversarial "Dirty Dozen" Payloads Blocked
1. Unauthenticated read or list on `/registrations` -> `PERMISSION_DENIED`.
2. Authenticated non-admin read/list on `/registrations` -> `PERMISSION_DENIED`.
3. Public `registrations` create attempting `status: 'diterima'` -> `PERMISSION_DENIED`.
4. Public `registrations` create with forged shadow field `isVerified: true` -> `PERMISSION_DENIED` (`hasOnly` rejects).
5. Public `registrations` create with invalid date format or 100KB `studentName` -> `PERMISSION_DENIED`.
6. Public `registrations` create with client-forged `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`.
7. Spoofed admin email with `email_verified: false` attempting to read `/registrations` or edit `/settings/school` -> `PERMISSION_DENIED`.
8. Non-admin attempting to write to `/admins/{theirUid}` to escalate privilege -> `PERMISSION_DENIED`.
9. Non-admin attempting to delete `/news/{id}` or `/gallery/{id}` -> `PERMISSION_DENIED`.
10. Document ID poisoning (`1.5KB` string or special chars) on `create`/`update` -> `PERMISSION_DENIED` (`isValidId`).
11. Admin update changing immutable `createdAt` -> `PERMISSION_DENIED`.
12. Oversized image payload (> 450,000 chars) on `/gallery` or `/settings/school` -> `PERMISSION_DENIED`.
