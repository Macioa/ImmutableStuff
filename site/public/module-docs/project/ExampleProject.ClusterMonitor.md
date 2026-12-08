# `ExampleProject.ClusterMonitor`

Monitors cluster node events and emits telemetry.

## Examples

    # Started by ExampleProject.Application; logs and emits telemetry as nodes join or leave
    children = [ExampleProject.ClusterMonitor]
    :telemetry.attach("nodes", [:cluster, :node, :up], fn _event, _measure, meta, _ -> IO.inspect(meta) end, nil)

# `child_spec`

Returns a specification to start this module under a supervisor.

See `Supervisor`.

# `init`

# `start_link`

Starts the cluster monitor, registered under its module name.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
