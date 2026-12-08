# `AuthWeb.Accounts.GroupTag`

Ecto schema joining an access group to the access tags it grants.

## Examples

    %AuthWeb.Accounts.GroupTag{}
    |> AuthWeb.Accounts.GroupTag.changeset(%{access_group_id: group.id, access_tag_id: tag.id})

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.GroupTag{
  __meta__: term(),
  group: AuthWeb.Accounts.AccessGroup.t() | nil,
  group_id: String.t() | nil,
  inserted_at: DateTime.t() | nil,
  tag: AuthWeb.Accounts.AccessTag.t() | nil,
  tag_id: String.t() | nil,
  updated_at: DateTime.t() | nil
}
```

# `changeset`

Casts and validates a group-tag link.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
