# `AuthWeb.SecurityJSONController`

Account security for the signed-in user: two-factor methods and the requirement toggle.

## Examples

    get("/users/security", SecurityJSONController, :show)
    post("/users/security/totp", SecurityJSONController, :new_totp)

# `disable_email`

DELETE /api/users/security/email: disables email codes.

# `disable_totp`

DELETE /api/users/security/totp: disables authenticator codes.

# `enable_email`

PUT /api/users/security/email: enables email codes once the emailed code is entered.

# `enable_totp`

PUT /api/users/security/totp: enables authenticator codes once a matching code is entered.

# `new_totp`

POST /api/users/security/totp: answers a fresh authenticator secret and its otpauth URI.

# `send_email_code`

POST /api/users/security/email: emails a code that enables email codes.

# `show`

GET /api/users/security: answers the account security status.

# `update`

PUT /api/users/security: turns the second-factor requirement on or off.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
