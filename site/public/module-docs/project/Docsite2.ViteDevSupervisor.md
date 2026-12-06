# `Docsite2.ViteDevSupervisor`

Dev only: starts each UI's Vite dev server, restarts servers that exit, and stops the Vite
processes it left behind when the web app stops.

## Examples

    # Started by the web app's application in dev
    children = [{Docsite2.ViteDevSupervisor, []}]

# `state`

```elixir
@type state() :: %{
  vite_servers: %{required(String.t()) =&gt; nil | Port.t()},
  existing_vite_pids: [Integer.t()],
  timeout: nil | PID.t()
}
```

# `child_spec`

Returns a specification to start this module under a supervisor.

See `Supervisor`.

# `init_state`

# `start_link`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
