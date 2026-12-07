# `mix compile.custom_compiler`

Mix compiler that runs after the Elixir compilers: prunes stale files from the _build priv copy,
writes the Swagger spec of each app a release holds, exports the :ui config to each UI's .env,
and builds the UIs a release holds.

## Examples

    # umbrella mix.exs
    compilers: Mix.compilers() ++ [:custom_compiler]

---

*Consult [api-reference.md](api-reference.md) for complete listing*
