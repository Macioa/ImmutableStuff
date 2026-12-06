# `AuthWeb.OAuth.Providers.Facebook`

Facebook sign in. Keys live in config/<env>/external_service_keys/oauth.exs.

## Examples

    {:ok, spec} = AuthWeb.OAuth.Adapter.fetch_provider("facebook")
    AuthWeb.OAuth.Adapter.authorization_url(spec, redirect_uri)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
