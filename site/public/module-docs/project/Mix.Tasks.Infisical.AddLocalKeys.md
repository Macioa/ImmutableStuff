# `mix infisical.add_local_keys`

Copies every non-blank key from config/<env>/external_service_keys/*.exs and every non-blank
setting from config/<env>/connections/*.exs into the Infisical project, as <GROUP>_<KEY>
(e.g. email: [api_key: "..."] -> EMAIL_API_KEY, cluster: [hosts: "..."] -> CLUSTER_HOSTS).

    mix infisical.add_local_keys              # dev keys -> the dev environment
    MIX_ENV=prod mix infisical.add_local_keys # prod keys -> the prod environment

- Not logged in: opens the Infisical login page and waits until the login arrives
- In Infisical with the same value: left alone
- Not in Infisical: added
- In Infisical with a different value: asks y/n, one key at a time
- Blank or missing locally: never touched in Infisical

Values are never printed.

## Examples

    mix infisical.add_local_keys

---

*Consult [api-reference.md](api-reference.md) for complete listing*
