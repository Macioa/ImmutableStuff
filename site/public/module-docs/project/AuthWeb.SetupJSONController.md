# `AuthWeb.SetupJSONController`

First-run setup: with the operator's setup code, creates the first user and account.

## Examples

    get("/setup", SetupJSONController, :show)
    post("/setup", SetupJSONController, :create)

# `create`

Exchanges the operator code for a short-lived proof kept in the session.

# `show`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
