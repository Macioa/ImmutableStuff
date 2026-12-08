# `ExampleProject.Plugs.ValidateBinaryId`

Plug that answers 400 through the fallback controller when the request's "id" param is not a
UUID. Requires a :fallback controller.

## Examples

    plug(ExampleProject.Plugs.ValidateBinaryId, fallback: ExampleProjectWeb.FallbackController)

# `call`

Passes the conn on when its id param is absent or a valid UUID, else hands it to the fallback controller.

# `init`

Checks that opts name a loaded :fallback controller; returns opts or an error tuple.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
