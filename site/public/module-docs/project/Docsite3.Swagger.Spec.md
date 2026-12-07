# `Docsite3.Swagger.Spec`

Serves an app's OpenAPI spec at /openapi.json: the routes its release wrote to priv, with the
app's ApiSpec overrides merged over them on each request, so URLs that depend on where things
run (the auth app's) come from the runtime config.

## Examples

    get("/openapi.json", Docsite3.Swagger.Spec, app: :docsite3_web, spec: Docsite3Web.ApiSpec)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
