# `AuthWeb.Accounts.Account`

Ecto schema for an account: the space users belong to, with an optional master account
above it, and the query for an account's hierarchy.

## Examples

    %AuthWeb.Accounts.Account{}
    |> AuthWeb.Accounts.Account.changeset(%{name: "Acme"})
    AuthWeb.Accounts.Account.build_account_hierarchy_query(user.id)

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.Account{
  __meta__: term(),
  access_entries: [AuthWeb.Accounts.AccountAccess.t()] | nil,
  access_tags: [map()] | nil,
  id: Ecto.UUID.t() | nil,
  inserted_at: term(),
  master_account: t() | nil,
  name: String.t() | nil,
  owner:
    %AuthWeb.Accounts.User{
      __meta__: term(),
      access_entries: term(),
      access_tags: term(),
      accounts: term(),
      confirmed_at: term(),
      current_password: term(),
      email: term(),
      email_otp_enabled_at: term(),
      hashed_password: term(),
      id: term(),
      inserted_at: term(),
      passkeys: term(),
      password: term(),
      recovery_codes: term(),
      sessions: term(),
      totp_enabled_at: term(),
      totp_last_used_at: term(),
      totp_secret: term(),
      two_factor_enabled: term(),
      updated_at: term()
    }
    | nil,
  owner_id: Ecto.UUID.t() | nil,
  parent_account: t() | nil,
  parent_account_id: Ecto.UUID.t() | nil,
  parent_accounts: [t()] | nil,
  updated_at: term()
}
```

# `build_account_hierarchy_query`

```elixir
@spec build_account_hierarchy_query(Ecto.Queryable.t(), Ecto.UUID.t()) ::
  Ecto.Query.t()
```

Builds a recursive query that returns all accounts owned by the given user along with their ancestor chain.
Each row contains the account struct, the descendant account id (an account owned by the user), and the depth
of the ancestor relative to that descendant (0 for the descendant itself, increasing by 1 per level).

# `put_master_account`

```elixir
@spec put_master_account(t()) :: t()
```

Populates the `master_account` virtual field by recursively walking
the account's parents until the root account is found.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
