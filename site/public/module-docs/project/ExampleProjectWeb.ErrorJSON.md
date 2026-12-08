# `ExampleProjectWeb.ErrorJSON`

This module is invoked by your endpoint in case of errors on JSON requests.

See config/config.exs.

## Examples

    ExampleProjectWeb.ErrorJSON.render("404.json", %{})
    # => %{errors: %{detail: "Not Found"}}

# `render`

Renders a JSON error body from the status in the template name, e.g. 404.json.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
