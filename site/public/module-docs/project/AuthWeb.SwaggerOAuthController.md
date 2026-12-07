# `AuthWeb.SwaggerOAuthController`

OAuth2 endpoints for Swagger UI's Authorize button, so it can call the API apps with an access
token. The password grant signs in with email and password. The authorization code grant (with
PKCE) signs in through a configured OAuth provider and returns a short-lived, encrypted code.

## Examples

    get("/oauth/authorize", SwaggerOAuthController, :authorize)
    post("/oauth/token", SwaggerOAuthController, :token)
    # POST /api/oauth/token grant_type=password&username=a@b.c&password=...
    # => {"access_token": "...", "token_type": "Bearer", "expires_in": 900}

# `authorize`

Issues a code for a signed-in user, or sends them to an OAuth provider to sign in first.

# `token`

Trades a password or an authorization code for an access token.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
