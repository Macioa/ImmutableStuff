# `ExampleProject.Infisical.ConfigProvider`

Fills blank external service keys and connection settings from Infisical before the app starts.

Every key listed in config/<env>/external_service_keys/*.exs (`:keys`) and every setting in
config/<env>/connections/*.exs (`:connections`, except infisical.exs, which holds Infisical's
own connection) is read from Infisical as <GROUP>_<KEY>, e.g. email.api_key -> EMAIL_API_KEY,
auth_database.host -> AUTH_DATABASE_HOST. Both are filled from one pull. A value written in a
file still wins. Pulled values live only in the application env in memory: nothing is written
to disk.

Auth: in :dev, a saved browser session, or the Infisical login page opens automatically.
Elsewhere, universal auth from INFISICAL_CLIENT_ID / INFISICAL_CLIENT_SECRET /
INFISICAL_PROJECT_ID, injected by the host (Docker Compose, Kubernetes, Fly.io, ECS...).

config/runtime.exs calls `pull/2` in every env, so `mix phx.server` and `mix release`
run the same code. It also works as a release `Config.Provider`, but runtime.exs runs before
release providers, so the call stays in runtime.exs where the keys are read.

## Examples

    # config/runtime.exs or a release's config_providers
    config_providers: [{ExampleProject.Infisical.ConfigProvider, []}]

# `pull`

Returns the app's :keys and :connections, as a keyword list, with blanks filled from Infisical.

# `settings`

Connection settings; runtime env vars win over the values baked in at build time.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
