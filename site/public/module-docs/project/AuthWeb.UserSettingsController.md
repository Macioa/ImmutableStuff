# `AuthWeb.UserSettingsController`

Browser pages for a user's settings and the email change confirmation link.

## Examples

    get("/users/settings", UserSettingsController, :edit)
    get("/users/settings/confirm_email/:token", UserSettingsController, :confirm_email)

# `confirm_email`

GET /users/settings/confirm_email/:token: applies the email change the token confirms.

# `edit`

GET /users/settings: renders the email and password settings forms.

# `update`

PUT /users/settings: updates the email (action update_email) or the password (action update_password).

---

*Consult [api-reference.md](api-reference.md) for complete listing*
