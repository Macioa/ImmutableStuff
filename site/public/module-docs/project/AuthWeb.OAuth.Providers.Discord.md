# `AuthWeb.OAuth.Providers.Discord`

Discord sign in. Keys live in config/<env>/external_service_keys/oauth.exs.

## Examples

    {:ok, spec} = AuthWeb.OAuth.Adapter.fetch_provider("discord")
    AuthWeb.OAuth.Adapter.authorization_url(spec, redirect_uri)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
