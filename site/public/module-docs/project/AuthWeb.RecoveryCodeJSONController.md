# `AuthWeb.RecoveryCodeJSONController`

Shows how many recovery codes the signed-in user has left and issues a new batch.

## Examples

    get("/users/recovery_codes", RecoveryCodeJSONController, :show)
    post("/users/recovery_codes", RecoveryCodeJSONController, :create)

# `create`

# `show`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
