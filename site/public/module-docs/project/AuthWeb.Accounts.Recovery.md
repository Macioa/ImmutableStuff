# `AuthWeb.Accounts.Recovery`

Issues recovery codes in the configured batch size:
`config :example_project, recovery_code_count: 12` (config/config.exs).

## Examples

    codes = AuthWeb.Accounts.Recovery.issue(user)
    AuthWeb.Accounts.Recovery.count()

# `count`

# `issue`

A fresh batch for the user; earlier codes stop working.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
