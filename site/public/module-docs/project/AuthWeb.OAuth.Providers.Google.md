# `AuthWeb.OAuth.Providers.Google`

Google sign in. Keys live in config/<env>/external_service_keys/oauth.exs.

## Examples

    {:ok, spec} = AuthWeb.OAuth.Adapter.fetch_provider("google")
    AuthWeb.OAuth.Adapter.authorization_url(spec, redirect_uri)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
