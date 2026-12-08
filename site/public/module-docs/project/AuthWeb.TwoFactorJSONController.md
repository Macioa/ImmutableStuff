# `AuthWeb.TwoFactorJSONController`

Finishes a password sign-in that needs a second factor.

## Examples

    post("/users/log_in/two_factor", TwoFactorJSONController, :create)
    post("/users/log_in/two_factor/email", TwoFactorJSONController, :send_code)

# `create`

POST /api/users/log_in/two_factor: checks the second-factor code for the challenge and answers the signed-in user.

# `send_code`

POST /api/users/log_in/two_factor/email: emails a sign-in code for the challenge.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
