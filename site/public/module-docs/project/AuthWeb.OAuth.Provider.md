# `AuthWeb.OAuth.Provider`

Behaviour for OAuth providers.

A provider only describes itself (endpoints, scope, quirks and where the user
fields live in its profile response). `AuthWeb.OAuth.Adapter` does all of the
work, so adding a provider means adding one small module:

    defmodule AuthWeb.OAuth.Providers.Example do
      use AuthWeb.OAuth.Provider,
        name: :example,
        label: "Example",
        authorize_url: "https://example.com/oauth/authorize",
        token_url: "https://example.com/oauth/token",
        user_url: "https://example.com/api/me",
        scope: "email profile"
    end

Options:
  * `:token_auth` - `:body` (default) sends the client credentials in the form,
    `:basic` sends them as HTTP basic auth
  * `:pkce` - `true` adds a PKCE challenge (required by some providers)
  * `:authorize_params` - extra query params for the authorize URL
  * `:emails_url` - endpoint listing the user's emails, used when the profile has none
  * `:fields` - where `id`, `email`, `name` and `picture` live in the profile.
    Each is a list of dotted paths tried in order, e.g. `email: ["mail", "upn"]`

## Examples

    defmodule AuthWeb.OAuth.Providers.Gitea do
      use AuthWeb.OAuth.Provider,
        name: :gitea,
        label: "Gitea",
        authorize_url: "https://gitea.example.com/login/oauth/authorize",
        token_url: "https://gitea.example.com/login/oauth/access_token",
        user_url: "https://gitea.example.com/api/v1/user"
    end

# `spec`

```elixir
@callback spec() :: map()
```

# `build`

Builds a provider spec from options, filling in defaults and profile field names.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
