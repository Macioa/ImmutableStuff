# `AuthWeb.PasswordJSONController`

Changing, setting and resetting passwords for the UI.

## Examples

    post("/users/reset_password", PasswordJSONController, :request_reset)
    put("/users/password", PasswordJSONController, :update)

# `request_reset`

POST /api/users/reset_password: emails reset instructions when the email has an account; always answers ok.

# `reset`

PUT /api/users/reset_password/:token: sets a new password for the reset token.

# `update`

PUT /api/users/password: changes the current user password after checking the current one.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
