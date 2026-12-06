# `BillingWeb.Router`

Routes the API app's requests: cluster status at /nodes, the UI at / and JSON under /api.
Generated routes are added below the IMMUTABLE ROUTER marker.

## Examples

    scope "/api", BillingWeb do
      pipe_through(:api)
      get("/notes", NoteController, :index)
    end

# `api`

# `call`

Callback invoked by Plug on every request.

# `formatted_routes`

# `init`

Callback required by Plug that initializes the router
for serving web requests.

# `payments_api`

# `verified_route?`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
