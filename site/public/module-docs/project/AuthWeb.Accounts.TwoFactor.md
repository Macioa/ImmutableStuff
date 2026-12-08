# `AuthWeb.Accounts.TwoFactor`

Second factors for password sign-in: an authenticator app (TOTP) and codes sent by email.

Passkeys and recovery codes already prove possession, so only the password
path asks for a second factor, and only while the user requires it.

## Examples

    AuthWeb.Accounts.TwoFactor.methods(user)
    AuthWeb.Accounts.TwoFactor.challenge_payload(user)

# `challenge`

A short-lived token standing in for a correct password until the second factor arrives.

# `challenge_methods`

The methods a sign-in challenge accepts: only email while the email is unverified.

# `challenge_payload`

What a sign-in or sign-up answers with when a second factor is needed.

# `challenged_user`

The user a challenge token from challenge/1 stands for, while it is still valid.

# `confirm_email`

Marks the email verified; a correct emailed code proves it.

# `deliver_email_code`

Emails a six digit code, replacing any code sent before.

# `disable_email`

Turns off email codes, unless the server requires them.

# `disable_totp`

Turns off authenticator app codes and clears the stored secret.

# `email_available?`

Whether email is set up (config/<env>/external_service_keys/email.exs), so email codes can be offered.

# `email_unverified?`

Under require_2fa an account's email must be verified, with an emailed code, before it
can sign in. New sign-ups and accounts that never verified get an email-only challenge.

# `enable_email`

Turns on email codes once the user enters one we sent.

# `enable_totp`

Stores the secret once the user proves their app produces matching codes.

# `hash`

How codes are stored: only their hash is kept.

# `methods`

The second factors the user has set up and can use right now.

# `new_code`

A random six digit code.

# `new_totp`

A fresh secret and the otpauth URI an authenticator app scans.

# `required?`

Whether password sign-in must be followed by a second factor.

# `server_required?`

The server's `require_2fa` setting (config/<env>/config.exs). While on, every account
counts as having email codes on and must use a second factor; accounts keep their own
settings underneath, so turning it off restores them.

# `set_required`

Turns the second-factor requirement on or off; on needs at least one method.

# `status`

Everything the account security page shows.

# `totp_uri`

The otpauth URI an authenticator app scans for the given encoded secret.

# `verify`

Checks a code for one of the user's enabled methods.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
