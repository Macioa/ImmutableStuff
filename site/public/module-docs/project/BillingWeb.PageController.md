# `BillingWeb.PageController`

Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.

## Examples

    get("/", BillingWeb.PageController, :index)

# `index`

Responds with this API app's name and an ok status.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
