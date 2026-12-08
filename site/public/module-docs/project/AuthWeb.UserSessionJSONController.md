# `AuthWeb.UserSessionJSONController`

Signs users in and out from the UI, and signs out every session.

## Examples

    post("/users/log_in", UserSessionJSONController, :create)
    delete("/users/log_out", UserSessionJSONController, :delete)
    delete("/users/sessions", UserSessionJSONController, :delete_all)

# `create`

POST /api/users/log_in: checks email and password and answers the signed-in user, or a second-factor challenge when one is required.

# `delete`

DELETE /api/users/log_out: ends the current session.

# `delete_all`

DELETE /api/users/sessions: revokes every session of the current user.

# `signed_in`

Renders the signed-in user with a bearer token, as every sign-in path answers.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
