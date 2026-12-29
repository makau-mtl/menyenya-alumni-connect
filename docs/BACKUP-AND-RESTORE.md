# Backups and restoring

The free Supabase plan keeps **no backups**. The **Backup** workflow on GitHub makes one every night
at about 01:17 Nairobi time and keeps each for 30 days. Each backup is one encrypted file,
`menyenya-db-YYYY-MM-DD.tar.gz.gpg`, holding the roles, the structure and all the data, including
sign-in accounts.

## One-time setup (product owner)

1. **Make the repository private.** GitHub → the repository → Settings → General → Danger Zone →
   Change visibility → Private. The backup does not run on a public repository, because anyone
   signed in to GitHub can download files that a public repository's workflows produce.
2. **Create a passphrase.** Use a password manager to make one of at least 30 random characters. Keep
   it offline with two officials (for example the Chairman and the Treasurer), because without it
   the backups can't be opened.
3. **Add it as a secret.** GitHub → Settings → Secrets and variables → Actions → New repository secret,
   named `BACKUP_PASSPHRASE`. (`SUPABASE_DB_URL` is already there for the Database workflow.)
4. **Test it.** GitHub → Actions → Backup → Run workflow. When it turns green, the run page lists the
   backup file under "Artifacts".

## Keep-alive

Supabase pauses a free project that gets too few database requests in a week. The **Keep-alive**
workflow reads a few public rows twice a day so that doesn't happen. If Supabase ever emails that the
project will be paused, open the project in the Supabase dashboard; that counts as activity too.

## Restoring (a developer does this)

1. Download the artifact from the Backup run and unzip it.
2. Decrypt and unpack:
   `gpg -d menyenya-db-YYYY-MM-DD.tar.gz.gpg | tar -xz` (asks for the passphrase)
3. Restore into an empty Supabase project, in this order:
   ```
   psql "$NEW_DB_URL" -v ON_ERROR_STOP=1 -f roles.sql -f schema.sql \
     -c 'SET session_replication_role = replica' -f data.sql
   ```
   This follows Supabase's guide "Backup and restore using the CLI".
4. Point the website at the new project (Vercel environment variables) and check sign-in, the
   member directory and the money totals.

## Restore test

Every three months, restore the latest backup into a spare free project, check the counts of
members, pledges and payments against the live site, and then delete the spare project. Note the
date of the test in docs/PROGRESS.md.
