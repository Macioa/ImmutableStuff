# `AuthWeb.UserConfirmationJSONController`

Confirms an account from the ?confirm=<token> link in the confirmation email.

## Examples

    post("/users/confirm/:token", UserConfirmationJSONController, :update)

# `update`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
