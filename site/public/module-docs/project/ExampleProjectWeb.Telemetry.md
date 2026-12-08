# `ExampleProjectWeb.Telemetry`

Supervises the telemetry poller and lists the Phoenix, Ecto and VM metrics shown by the
LiveDashboard.

## Examples

    ExampleProjectWeb.Telemetry.metrics()
    live_dashboard("/dashboard", metrics: ExampleProjectWeb.Telemetry)

# `child_spec`

Returns a specification to start this module under a supervisor.

See `Supervisor`.

# `metrics`

The Phoenix, Ecto and VM metrics shown by the LiveDashboard.

# `start_link`

Starts the telemetry supervisor and its poller.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
