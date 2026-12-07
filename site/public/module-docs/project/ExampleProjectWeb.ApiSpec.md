# `ExampleProjectWeb.ApiSpec`

What `ExampleProject.Swagger.Spec` merges over this app's spec each time it serves /openapi.json:
the server and, once auth is added, its security schemes, with URLs from the runtime config.

## Examples

    iex> ExampleProjectWeb.ApiSpec.overrides() |> Map.has_key?(:servers)
    true

# `overrides`

Deep-merged over the written spec.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
