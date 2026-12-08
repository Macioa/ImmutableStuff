# `AuthWeb.SetupJSONController`

First-run setup: with the operator's setup code, creates the first user and account.

## Examples

    get("/setup", SetupJSONController, :show)
    post("/setup", SetupJSONController, :create)

# `create`

Exchanges the operator code for a short-lived proof kept in the session.

# `show`

GET /auth/setup: answers whether the instance still needs its first account claimed.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
