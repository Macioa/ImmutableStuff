# `AuthWeb.Accounts.AccessGroup`

Ecto schema for an access group: a named set of access tags given to users together.

## Examples

    %AuthWeb.Accounts.AccessGroup{}
    |> AuthWeb.Accounts.AccessGroup.changeset(%{name: "admins"})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.AccessGroup{
  __meta__: term(),
  desc: String.t() | nil,
  inserted_at: DateTime.t() | nil,
  name: String.t() | nil,
  tags: [AuthWeb.Accounts.AccessTag.t()] | nil,
  updated_at: DateTime.t() | nil
}
```

# `changeset`

Casts and validates access group fields.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
