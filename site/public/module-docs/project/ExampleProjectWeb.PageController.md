# `ExampleProjectWeb.PageController`

Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.

## Examples

    get("/", ExampleProjectWeb.PageController, :index)

# `admin_ui`

Serves the admin_ui UI: its built index.html, a redirect to its own server, or 404.

# `index`

Serves the ui UI: its built index.html, a redirect to its own server, or 404.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
