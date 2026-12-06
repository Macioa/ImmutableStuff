# `AuthWeb.Accounts.OAuthToken`

Ecto schema for a provider's tokens on a linked OAuth account.

## Examples

    %AuthWeb.Accounts.OAuthToken{}
    |> AuthWeb.Accounts.OAuthToken.changeset(%{access_token: token, provider: "github"})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.OAuthToken{
  __meta__: term(),
  access_token: String.t() | nil,
  expires_at: DateTime.t() | nil,
  id: Ecto.UUID.t() | nil,
  inserted_at: DateTime.t() | nil,
  provider: String.t() | nil,
  provider_email: String.t() | nil,
  provider_user_id: String.t() | nil,
  refresh_token: String.t() | nil,
  updated_at: DateTime.t() | nil,
  user: AuthWeb.Accounts.User.t() | Ecto.Association.NotLoaded.t() | nil,
  user_id: Ecto.UUID.t() | nil
}
```

---

*Consult [api-reference.md](api-reference.md) for complete listing*
