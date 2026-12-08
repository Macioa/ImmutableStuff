# `AuthWeb.UserConfirmationController`

Browser pages for confirming an account and resending the confirmation email.

## Examples

    get("/users/confirm", UserConfirmationController, :new)
    get("/users/confirm/:token", UserConfirmationController, :edit)

# `create`

POST /users/confirm: emails confirmation instructions when the email has an unconfirmed account.

# `edit`

GET /users/confirm/:token: renders the confirm-account page for the token.

# `new`

GET /users/confirm: renders the form that resends confirmation instructions.

# `update`

POST /users/confirm/:token: confirms the account, or redirects with an error when the link is invalid or expired.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
