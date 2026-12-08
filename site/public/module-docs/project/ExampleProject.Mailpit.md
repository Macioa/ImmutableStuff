# `ExampleProject.Mailpit`

Local email inbox for dev.

The web endpoint runs `install_and_run/0` as a watcher:
it downloads Mailpit 1.34.0 for this OS into _build/mailpit once, then runs it.
Inbox: http://localhost:8025. Never installed or started outside dev.

## Examples

    # config/dev.exs, under the web endpoint
    watchers: [mailpit: {ExampleProject.Mailpit, :install_and_run, []}]

# `install`

Downloads the binary for this OS unless it is already there. Returns its path.

# `install_and_run`

Starts Mailpit for local email, downloading it first if needed; does nothing when it already runs.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
