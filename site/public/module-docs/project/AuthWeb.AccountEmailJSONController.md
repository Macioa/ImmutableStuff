# `AuthWeb.AccountEmailJSONController`

Changes the signed-in user's email, verifying it first while require_2fa is on.

## Examples

    post("/users/email", AccountEmailJSONController, :create)
    put("/users/email", AccountEmailJSONController, :update)

# `create`

POST /api/users/email: saves the new email, or emails a verification code to it first.

# `update`

PUT /api/users/email: saves the new email once the code sent to it is entered.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
