# Optional AutoDocs backend

AutoDocs remains static and free to use without a backend. This optional integration provides real email/password accounts, explicit private learning backup upload/download, moderated community graph submissions and aggregate team dashboards using a dedicated Supabase project. No hosted project has been provisioned by the repository.

## Setup

1. Create a dedicated Supabase project. Review current pricing and usage limits.
2. In its SQL editor apply `backend/schema.sql` once. Review permissions and run the RLS tests in a disposable database before opening registration. Do not use this schema to modify existing unrelated tables.
3. Configure Auth email confirmation, allowed redirects and SMTP as appropriate. Enable abuse protections and rate limits for public registration.
4. In the AutoDocs Cloud accounts page, enter the standard HTTPS project URL and its **publishable** key (`sb_publishable_...`). Never enter an admin/service-role/secret key. Each browser configures the project independently. Tokens are held in page memory only; reload requires sign-in.
5. Sign in and explicitly upload a backup. Downloads are restored through Collections and backup. No background synchronization or automatic merging is implemented.
6. Community submissions start pending. The operator reviews the JSON in the database and approves/rejects through the trusted admin console (for example update the specific submission's status after review); there is no public moderator API. Treat graph content as untrusted and do not execute it.
7. Owners add team members by their registered UUID; each member explicitly shares aggregate course completion. Removing a member removes their team progress. Do not share personal information in aliases.

Private backups exclude code workspace and snippet files. The backend does not run code or host AI inference. Review RLS, resource limits, quota abuse, data retention, account deletion and legal requirements before public deployment. SQL policy checks cover basic ownership and moderation but do not replace full Supabase integration/security testing.

Sources: https://supabase.com/docs/guides/database/postgres/row-level-security and https://supabase.com/docs/guides/getting-started/api-keys.

## Profile and moderation migration

Apply `backend/002-profile-moderation.sql` after schema.sql. Profiles are private by default. A trusted database operator assigns moderators by inserting existing account UUIDs into `ad_private.moderators`; clients cannot assign this role. Moderation RPCs check the allowlist, resolve reports and record private audit entries. Production Supabase integration and abuse testing are still required. Profile deletion is not account deletion.

## Migration 003: conflict-safe backups

Apply `backend/003-backup-revision.sql`. Direct writes to the backup table are revoked for authenticated users; the save/delete RPCs enforce ownership and compare-and-swap revision checks. Check or download the remote revision before uploading. On a conflict, download the newer copy, review differences locally, and explicitly reconcile before retrying. No automatic merge is performed. The signed-in password change uses Supabase Auth; password recovery, OAuth and account deletion are not implemented here. Verify live provider behavior before production.
