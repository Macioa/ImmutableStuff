# `ExampleProject.ViteDevSupervisor`

Dev only: starts each UI's Vite dev server, restarts servers that exit, and stops the Vite
processes it left behind when the web app stops. Under `mix phx.server` it also opens each
UI (at the URL Vite prints), the LiveDashboard and Swagger UI in the browser, once per run.
Set `NO_BROWSER=1` to skip that.

## Examples

    # Started by the web app's application in dev
    children = [{ExampleProject.ViteDevSupervisor, []}]

# `state`

```elixir
@type state() :: %{
  vite_servers: %{required(String.t()) =&gt; nil | Port.t()},
  existing_vite_pids: [Integer.t()],
  timeout: nil | PID.t(),
  opened: [String.t()]
}
```

# `child_spec`

Returns a specification to start this module under a supervisor.

See `Supervisor`.

# `init_state`

The default server state merged with the given map.

# `start_link`

Starts the Vite dev supervisor, registered under its module name.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
