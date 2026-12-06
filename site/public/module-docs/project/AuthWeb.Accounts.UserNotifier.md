# `AuthWeb.Accounts.UserNotifier`

Every email the auth app sends, as themed HTML with a plain-text part.

## Examples

    AuthWeb.Accounts.UserNotifier.deliver_confirmation_instructions(user, url)
    AuthWeb.Accounts.UserNotifier.deliver_two_factor_code(user, "123456")

# `deliver_confirmation_instructions`

Deliver instructions to confirm account.

# `deliver_email_verification_code`

Deliver a code that verifies an email address before it is used.

# `deliver_invitation`

Deliver an invitation to create an account.

# `deliver_reset_password_instructions`

Deliver instructions to reset a user password.

# `deliver_two_factor_code`

Deliver a two-factor sign-in code.

# `deliver_update_email_instructions`

Deliver instructions to update a user email.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
