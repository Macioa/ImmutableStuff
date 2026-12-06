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

# `link`

Links a provider account to the user, or refreshes its tokens when it is already theirs.

# `link_token`

A short-lived token the account page passes to the OAuth popup to link instead of sign in.

# `link_user`

# `list`

# `pending`

# `pending_details`

# `provider_email`

# `provider_user_id`

# `send_signup_code`

Emails the code that verifies the sign-up email.

# `unlink`

# `user_for`

The user a provider account is linked to, or nil.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
