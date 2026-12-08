# Your Account

Open **Account settings** from the account menu (or the sidebar, if you're a member or admin).

## Changing your password

Every signed-in user can change their password under **Account settings → Password**.

![The Account settings page](/images/guide/account.png)

- The **current password is required**.
- After a change, your **other sessions are signed out**.
- Changing your password also invalidates any outstanding [reset link](/admin/password-recovery) for your account.

## Forgotten your password?

There is no email delivery in PrintBench, so the _Forgot password?_ page can't send you a link. Ask an admin: they create a private, single-use reset link for you under **Users**. See [Password Recovery](/admin/password-recovery).

## Model-site connections

Members and admins also see connection forms for importing models:

- **MakerWorld**: your account cookie.
- **Thingiverse**: your own App Token.

Credentials are per user, encrypted at rest and never shown again after saving. See [Importing from Model Sites](/guide/imports#connecting-your-accounts).

## API tokens

**Account settings → API tokens** makes tokens that let scripts and other apps, such as Home Assistant or a print-farm dashboard, use PrintBench as you. Each token carries scopes that limit what it may do, and can never do more than your role allows. A token is shown once, when it is made; revoke one here when you stop using it. See [Tokens & Scopes](/api/tokens).

## Help and documentation

**Help and documentation** in the account menu opens this site, <https://docs.printbench.app/>, in a new tab. It is a link out rather than a page inside PrintBench, so your instance doesn't carry a copy of the documentation and the guide can be corrected without upgrading.

## Signing out

**Sign out** is in the account menu.

## Joining an instance

You'll get an **invitation link** from an admin (or have an account created for you). Open the link, choose a password and you're in. Invitations can be locked to one email address. See [Users & Roles](/admin/users).
