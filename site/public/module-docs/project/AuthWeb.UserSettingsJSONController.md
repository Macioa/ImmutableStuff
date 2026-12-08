# `AuthWeb.UserSettingsJSONController`

Shows and updates the signed-in user's settings for the UI.

## Examples

    get("/users/settings", UserSettingsJSONController, :show)
    put("/users/settings", UserSettingsJSONController, :update)

# `show`

GET /api/users/settings: answers the current user.

# `update`

PUT /api/users/settings: updates the current user settings.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
