# `ExampleProject.Infisical.Project`

Dev only: finds the Infisical project named after the app, or creates it, and writes its id
into every config/<env>/connections/infisical.exs so other envs use it too.

## Examples

    {:ok, project_id} = ExampleProject.Infisical.Project.ensure(settings, token)

# `ensure`

The project id: the configured one, or the app's project found or created. Returns {:ok, id}.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
