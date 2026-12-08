# `AuthWeb.Accounts.ApiToken`

Short-lived PASETO v4.public access tokens for API nodes.

The session token stays the refresh token: it lives in the database and is
revoked on log out. An access token is signed with Ed25519 and carries the
user's id, email and access (tag and group ids), so an API node checks it
without any database, even one running apart from the auth app. It stays valid
until it expires (default 15 minutes) even after its session is revoked or the
user's access changes. Refresh it at POST /api/users/token.

The signing seed is the api_token keys file (API_TOKEN_SIGNING_SEED),
32 bytes in url-safe base64.

## Examples

    %{"access_token" => token} = AuthWeb.Accounts.ApiToken.grant(session_token)
    AuthWeb.Accounts.ApiToken.user_from_token(token)

# `access_from_token`

Returns the tag and group ids a valid access token carries, or nil.

# `access_token?`

True when the string looks like an access token rather than a session token.

# `decode_session`

Decodes a url-safe base64 session token, or returns nil.

    AuthWeb.Accounts.ApiToken.decode_session(Base.url_encode64(session_token))

# `grant`

Grants an access token for a session token, or %{} when the session is gone.

# `grant_encoded`

Grants an access token for a url-safe base64 session token.

# `issue`

Signs an access token for the user, their access and the session it came from.

# `open`

Verifies a token with the Ed25519 public key: {:ok, message} or :error.

# `sign`

Signs a message with the Ed25519 secret key into a token with the header.

# `ttl`

Access token lifetime in seconds (config :ttl, default 900).

# `user_from_token`

Returns the user of a valid access token from its claims alone, or nil: the id and email,
without reading the database. `access_from_token/1` gives the tags and groups it carries.

# `verify`

Returns the claims of a valid, unexpired access token, or :error.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
