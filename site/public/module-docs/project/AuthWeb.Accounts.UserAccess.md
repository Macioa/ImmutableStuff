# `AuthWeb.Accounts.UserAccess`

Ecto schema giving a user an access tag or group.

## Examples

    %AuthWeb.Accounts.UserAccess{}
    |> AuthWeb.Accounts.UserAccess.changeset(%{user_id: user.id, access_tag_id: tag.id})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.UserAccess{
  __meta__: term(),
  group: AuthWeb.Accounts.AccessGroup.t() | nil,
  group_id: String.t() | nil,
  inserted_at: DateTime.t() | nil,
  tag: AuthWeb.Accounts.AccessTag.t() | nil,
  tag_id: String.t() | nil,
  updated_at: DateTime.t() | nil,
  user: AuthWeb.Accounts.User.t() | nil,
  user_id: Ecto.UUID.t() | nil
}
```

# `changeset`

Casts and validates a user access entry.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
