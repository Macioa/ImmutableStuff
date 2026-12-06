# `Docsite2Web.Router`

Routes requests to the web app's controllers: the UI at /, cluster status at /nodes and
JSON under /api. Generated routes are added below the IMMUTABLE ROUTER marker.

## Examples

    scope "/api", Docsite2Web do
      pipe_through(:api)
resources "/invoice", InvoiceController
put "/invoice", InvoiceController, :update
delete "/invoice", InvoiceController, :delete
      get("/notes", NoteController, :index)
    end

# `api`

# `call`

Callback invoked by Plug on every request.

# `formatted_routes`

# `init`

Callback required by Plug that initializes the router
for serving web requests.

# `verified_route?`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
