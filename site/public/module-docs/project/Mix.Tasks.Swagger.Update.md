# `mix swagger.update`

Infers an OpenAPI 3.1 spec of each app's /api routes from its router, JSON views and Ecto
schemas (PhoenixSpec) and writes it to the app's `priv/openapi.json`, which
`ExampleProject.Swagger.Spec` serves at /openapi.json. A release runs it for the apps it holds (when
`auto_swagger` is on); run it yourself to see route changes in development.

## Examples

    mix swagger.update                  # every app with a router
    mix swagger.update example_project_web        # only the named ones
    mix swagger.update --auto           # every app, when auto_swagger is on

# `write`

Writes one app's spec, to its priv in the source and in the build (which a release has
already copied, and which an app without a priv folder does not have yet). Apps without a
router are skipped.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
