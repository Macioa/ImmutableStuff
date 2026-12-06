# `AuthWeb.SecurityJSONController`

Account security for the signed-in user: two-factor methods and the requirement toggle.

## Examples

    get("/users/security", SecurityJSONController, :show)
    post("/users/security/totp", SecurityJSONController, :new_totp)

# `disable_email`

# `disable_totp`

# `enable_email`

# `enable_totp`

# `new_totp`

# `send_email_code`

# `show`

# `update`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
