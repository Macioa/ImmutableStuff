# `AuthWeb.Plugs.RequireAccess`

Restricts routes to users holding any of the listed access tags or groups.

A plain entry (atom or string) matches a tag or a group of that name: the
database keeps tag and group names apart. Use `tag:` or `group:` to require
only one kind. Run it after
`:fetch_current_user`, inside a pipeline:

    pipeline :billing do
      plug AuthWeb.Plugs.RequireAccess, [:finance, :admins, "billing:read"]
    end

    scope "/api/billing", AuthWeb do
      pipe_through [:api, :billing]
      get "/invoices", InvoiceController, :index
    end

Responds 401 without a user and 403 without a matching grant.

## Examples

    plug(AuthWeb.Plugs.RequireAccess, tags: ["billing"], groups: ["admins"])

---

*Consult [api-reference.md](api-reference.md) for complete listing*
