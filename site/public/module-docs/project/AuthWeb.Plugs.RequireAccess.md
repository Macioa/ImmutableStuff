# `AuthWeb.Plugs.RequireAccess`

Restricts routes to users holding any of the listed access tags or groups.

Plain entries are tags. Use `group:` for a tag group. Run it after
`:fetch_current_user`, inside a pipeline:

    pipeline :billing do
      plug AuthWeb.Plugs.RequireAccess, ["billing:read", :finance, group: "admins"]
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
