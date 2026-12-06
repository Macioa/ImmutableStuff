# `AuthWeb.UserSessionJSONController`

Signs users in and out from the UI, and signs out every session.

## Examples

    post("/users/log_in", UserSessionJSONController, :create)
    delete("/users/log_out", UserSessionJSONController, :delete)
    delete("/users/sessions", UserSessionJSONController, :delete_all)

# `create`

# `delete`

# `delete_all`

# `signed_in`

Renders the signed-in user with a bearer token, as every sign-in path answers.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
