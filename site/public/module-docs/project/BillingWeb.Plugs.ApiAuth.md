# `BillingWeb.Plugs.ApiAuth`

Requires a bearer token issued by the auth app: a PASETO access token, checked by its
signature, or a session token, checked in the auth database.

## Examples

    plug BillingWeb.Plugs.ApiAuth
    BillingWeb.Plugs.ApiAuth.user_from_token(token)

# `user_from_token`

The user for an API access token or a session token, or nil

---

*Consult [api-reference.md](api-reference.md) for complete listing*
