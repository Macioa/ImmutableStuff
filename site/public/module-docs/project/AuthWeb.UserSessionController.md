# `AuthWeb.UserSessionController`

Browser pages for signing in and out.

## Examples

    get("/users/log_in", UserSessionController, :new)
    delete("/users/log_out", UserSessionController, :delete)

# `create`

POST /users/log_in: logs the user in with email and password, or re-renders the form with an error.

# `delete`

DELETE /users/log_out: logs the user out.

# `new`

GET /users/log_in: renders the log-in form.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
