# `AuthWeb.Accounts.OAuthState`

Ecto schema for a pending OAuth sign-in: the state value sent to the provider, checked on its
callback and removed once expired.

## Examples

    %AuthWeb.Accounts.OAuthState{}
    |> AuthWeb.Accounts.OAuthState.changeset(%{state: state, provider: "github"})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.OAuthState{
  __meta__: term(),
  expires_at: DateTime.t() | nil,
  id: Ecto.UUID.t() | nil,
  inserted_at: DateTime.t() | nil,
  provider: String.t() | nil,
  state: String.t() | nil
}
```

---

*Consult [api-reference.md](api-reference.md) for complete listing*
