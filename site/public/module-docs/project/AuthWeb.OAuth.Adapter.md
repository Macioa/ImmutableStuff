# `AuthWeb.OAuth.Adapter`

Runs the OAuth2 authorization code flow for any `AuthWeb.OAuth.Provider`.

Credentials come from `config :example_project_auth, :oauth` (see `config/<env>/external_service_keys/oauth.exs`).
A provider without both a client ID and secret is treated as switched off:
it is left out of `enabled_providers/0` and `fetch_provider/1` refuses it.

## Examples

    {:ok, spec} = AuthWeb.OAuth.Adapter.fetch_provider("github")
    AuthWeb.OAuth.Adapter.authorization_url(spec, redirect_uri)

# `authorization_url`

Stores a CSRF state and returns the provider's authorization URL.

# `enabled_providers`

Providers whose keys are configured, with their credentials attached.

# `exchange_code`

Exchanges an authorization code for the provider's token response.

# `fetch_provider`

Finds an enabled provider by its name, e.g. "google".

# `get_user_info`

Fetches the user's profile and normalizes it to id, email, name and picture.

# `public_providers`

Name and label of each enabled provider, for the UI to render buttons.

# `validate_state`

Validates and consumes a CSRF state.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
