# `AuthWeb.UserConfirmationJSONController`

Confirms an account from the ?confirm=<token> link in the confirmation email.

## Examples

    post("/users/confirm/:token", UserConfirmationJSONController, :update)

# `update`

POST /api/users/confirm/:token: confirms the account the token belongs to.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
