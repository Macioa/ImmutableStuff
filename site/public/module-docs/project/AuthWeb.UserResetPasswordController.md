# `AuthWeb.UserResetPasswordController`

Browser pages for requesting a password reset and setting the new password.

## Examples

    get("/users/reset_password", UserResetPasswordController, :new)
    put("/users/reset_password/:token", UserResetPasswordController, :update)

# `create`

POST /users/reset_password: emails reset instructions when the email has an account.

# `edit`

GET /users/reset_password/:token: renders the new-password form for a valid token.

# `new`

GET /users/reset_password: renders the forgot-password form.

# `update`

PUT /users/reset_password/:token: sets the new password, or re-renders the form with errors.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
