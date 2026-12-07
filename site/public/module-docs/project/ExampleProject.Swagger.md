# `ExampleProject.Swagger`

Swagger for every Phoenix app in the umbrella, each on its own server. A release writes each
app's spec from its router (`mix swagger.update`, when `auto_swagger` is on), and the app
serves it with Swagger UI at /swaggerui (when `serve_swagger` is on). Both flags sit under
`config :example_project, :swagger` in each env's config.

The spec file holds the routes only. What depends on where things run, such as the auth
app's URL, is merged in by `ExampleProject.Swagger.Spec` when the page asks for it.

## Examples

    iex> ExampleProject.Swagger.enabled?(:serve_swagger)
    true

# `enabled?`

Whether a Swagger flag (`:auto_swagger` or `:serve_swagger`) is on; both default to on.

# `spec_path`

Where an app keeps its spec, under priv.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
