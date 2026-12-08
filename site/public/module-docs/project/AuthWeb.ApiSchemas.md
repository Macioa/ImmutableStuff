# `AuthWeb.ApiSchemas`

OpenAPI schemas shared by the JSON controllers' `__openapi__/0` declarations: the user that
AuthWeb.UserJSON renders and the bodies every sign-in path answers with.

## Examples

    AuthWeb.ApiSchemas.signed_in(%{recovery_codes: AuthWeb.ApiSchemas.recovery_codes()})

# `empty`

A request that carries no body fields.

# `grant_properties`

An access token grant: a short-lived token for the API apps and its lifetime in seconds.

# `recovery_codes`

A fresh batch of plaintext recovery codes, shown once.

# `signed_in`

The user with their session token and an access token, plus any extra properties.

# `status`

A body that only reports what happened, e.g. %{status: "sent"}.

# `user`

A user as AuthWeb.UserJSON renders it.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
