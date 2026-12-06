# `AuthWeb.Accounts.ApiToken`

Short-lived PASETO v4.public access tokens for API nodes.

The session token stays the refresh token: it lives in the database and is
revoked on log out. An access token is signed with Ed25519 and checked
without a session lookup, so it stays valid until it expires (default 15
minutes) even after its session is revoked. Refresh it at POST /api/users/token.

The signing seed is the api_token keys file (API_TOKEN_SIGNING_SEED),
32 bytes in url-safe base64.

## Examples

    %{"access_token" => token} = AuthWeb.Accounts.ApiToken.grant(session_token)
    AuthWeb.Accounts.ApiToken.user_from_token(token)

# `access_token?`

True when the string looks like an access token rather than a session token.

# `grant`

Grants an access token for a session token, or %{} when the session is gone.

# `grant_encoded`

Grants an access token for a url-safe base64 session token.

# `issue`

Signs an access token for the user and the session it came from.

# `open`

# `sign`

# `ttl`

# `user_from_token`

Returns the user of a valid access token, or nil.

# `verify`

Returns the claims of a valid, unexpired access token, or :error.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
