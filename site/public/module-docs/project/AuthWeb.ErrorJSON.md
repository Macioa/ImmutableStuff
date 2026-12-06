# `AuthWeb.ErrorJSON`

Renders the API app's JSON error bodies, invoked by its endpoint on errors.

## Examples

    AuthWeb.ErrorJSON.render("404.json", %{})
    # => %{errors: %{detail: "Not Found"}}

# `render`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
