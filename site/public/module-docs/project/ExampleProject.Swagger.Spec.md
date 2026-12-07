# `ExampleProject.Swagger.Spec`

Serves an app's OpenAPI spec at /openapi.json: the routes its release wrote to priv, with the
app's ApiSpec overrides merged over them on each request, so URLs that depend on where things
run (the auth app's) come from the runtime config.

## Examples

    get("/openapi.json", ExampleProject.Swagger.Spec, app: :example_project_web, spec: ExampleProjectWeb.ApiSpec)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
