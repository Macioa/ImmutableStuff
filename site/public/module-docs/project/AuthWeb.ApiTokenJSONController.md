# `AuthWeb.ApiTokenJSONController`

Issues a signed-in user a short-lived access token for the API apps.

## Examples

    post("/users/token", ApiTokenJSONController, :create)

# `create`

Trades the session (refresh) token for a fresh access token.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
