# `AuthWeb.Router`

Routes the auth app: setup, sign-in, registration, passwords, two-factor, passkeys, OAuth,
settings and invitations, as JSON for the UI and as browser pages.

## Examples

    post("/users/log_in", UserSessionJSONController, :create)
    get("/oauth/:provider", OAuthController, :initiate)

# `api`

# `api_authenticated`

# `browser`

# `call`

Callback invoked by Plug on every request.

# `formatted_routes`

# `init`

Callback required by Plug that initializes the router
for serving web requests.

# `invitations`

# `verified_route?`

# `webauthn_ceremony`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
