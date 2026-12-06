# `Docsite2.Plugs.ValidateBinaryId`

Plug that answers 400 through the fallback controller when the request's "id" param is not a
UUID. Requires a :fallback controller.

## Examples

    plug(Docsite2.Plugs.ValidateBinaryId, fallback: Docsite2Web.FallbackController)

# `call`

# `init`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
