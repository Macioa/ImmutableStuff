# `AuthWeb.Accounts.AccountAccess`

Ecto schema joining a user to an account they can reach.

## Examples

    %AuthWeb.Accounts.AccountAccess{}
    |> AuthWeb.Accounts.AccountAccess.changeset(%{user_id: user.id, account_id: account.id})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.AccountAccess{
  __meta__: term(),
  account: AuthWeb.Accounts.Account.t() | nil,
  account_id: Ecto.UUID.t() | nil,
  group_ids: [String.t()],
  inserted_at: DateTime.t() | nil,
  tag: AuthWeb.Accounts.AccessTag.t() | nil,
  tag_id: String.t() | nil,
  updated_at: DateTime.t() | nil
}
```

# `changeset`

Casts and validates an account access entry.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
