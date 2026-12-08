# `AuthWeb.Accounts.AccessTag`

Ecto schema for an access tag: one permission that routes can require.

## Examples

    %AuthWeb.Accounts.AccessTag{}
    |> AuthWeb.Accounts.AccessTag.changeset(%{name: "billing"})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.AccessTag{
  __meta__: term(),
  desc: String.t() | nil,
  groups: [AuthWeb.Accounts.AccessGroup.t()] | nil,
  inserted_at: DateTime.t() | nil,
  name: String.t() | nil,
  updated_at: DateTime.t() | nil
}
```

# `changeset`

Casts and validates access tag fields.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
