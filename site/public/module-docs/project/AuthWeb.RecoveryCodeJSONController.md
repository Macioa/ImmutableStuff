# `AuthWeb.RecoveryCodeJSONController`

Shows how many recovery codes the signed-in user has left and issues a new batch.

## Examples

    get("/users/recovery_codes", RecoveryCodeJSONController, :show)
    post("/users/recovery_codes", RecoveryCodeJSONController, :create)

# `create`

POST /api/users/recovery_codes: issues a fresh batch of recovery codes, shown once.

# `show`

GET /api/users/recovery_codes: answers how many recovery codes are left.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
