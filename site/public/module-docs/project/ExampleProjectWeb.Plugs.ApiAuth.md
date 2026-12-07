# `ExampleProjectWeb.Plugs.ApiAuth`

Requires a bearer token issued by the auth app: a PASETO access token,
checked by its signature, or a session token, checked in the shared database.

## Examples

    pipeline :authenticated do
      plug(ExampleProjectWeb.Plugs.ApiAuth)
    end

# `socket_id`

The socket id Ithibati broadcasts "disconnect" to when the token's session is revoked.

# `user_from_token`

Returns the user for an access token or an encoded session token, or nil.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
