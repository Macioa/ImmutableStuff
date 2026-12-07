# `Docsite3AuthDb.Application`

Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

## Examples

    # Started by OTP from the database app's mix.exs
    Supervisor.which_children(Docsite3AuthDb.Supervisor)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
