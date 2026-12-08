# `AuthWeb.PasskeyJSONController`

Lists, renames and removes the signed-in user's passkeys.

## Examples

    get("/users/passkeys", PasskeyJSONController, :index)
    put("/users/passkeys/:id", PasskeyJSONController, :update)
    delete("/users/passkeys/:id", PasskeyJSONController, :delete)

# `delete`

DELETE /api/users/passkeys/:id: removes a passkey.

# `index`

GET /api/users/passkeys: lists the current user passkeys.

# `update`

PUT /api/users/passkeys/:id: renames a passkey.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
