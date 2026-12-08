# `BillingWeb.ErrorJSON`

Renders the API app's JSON error bodies, invoked by its endpoint on errors.

## Examples

    BillingWeb.ErrorJSON.render("404.json", %{})
    # => %{errors: %{detail: "Not Found"}}

# `render`

Renders a JSON error body from the status in the template name, e.g. 404.json.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
