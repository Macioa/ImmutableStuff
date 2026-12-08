# `AuthWeb.Accounts.OAuthAccounts`

OAuth accounts linked to users. A user can link any number of them, several from the
same provider too; each provider account belongs to one user.

Signing up with OAuth does not create the user straight away. The provider's details
wait in an encrypted `pending` token while the person picks the account's email, which
does not have to match the provider's. While `require_2fa` is on, that email is
verified with a code first. The code is derived from the token and the email, so
nothing is stored before the account exists.

## Examples

    AuthWeb.Accounts.OAuthAccounts.list(user)
    AuthWeb.Accounts.OAuthAccounts.user_for("github", "12345")

# `complete_signup`

Creates the user with the chosen email and links the provider account.

# `email_verification_required?`

Whether the email chosen for an OAuth sign-up must be verified with a code.

# `link`

Links a provider account to the user, or refreshes its tokens when it is already theirs.

# `link_token`

A short-lived token the account page passes to the OAuth popup to link instead of sign in.

# `link_user`

The user a link token from link_token/1 stands for: {:ok, user} or :error.

# `list`

The provider accounts linked to the user, oldest first.

# `pending`

An encrypted token holding a provider sign-up until the user picks an email.

# `pending_details`

Decrypts a pending sign-up token: {:ok, attrs} or {:error, :expired}.

# `provider_email`

The profile email, or nil when missing or an undeliverable placeholder.

# `provider_user_id`

The provider user id from a profile (id or sub), as a string.

# `send_signup_code`

Emails the code that verifies the sign-up email.

# `unlink`

Unlinks one of the user provider accounts; {:error, :not_found} when it is not theirs.

# `user_for`

The user a provider account is linked to, or nil.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
