# `ExampleProject.Plugs.ValidateBinaryId`

Plug that answers 400 through the fallback controller when the request's "id" param is not a
UUID. Requires a :fallback controller.

## Examples

    plug(ExampleProject.Plugs.ValidateBinaryId, fallback: ExampleProjectWeb.FallbackController)

# `call`

# `init`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
