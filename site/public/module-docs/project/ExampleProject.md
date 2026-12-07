# `ExampleProject`

ExampleProject keeps the contexts that define your domain
and business logic.

Contexts are also responsible for managing your data, regardless
if it comes from the database, an external API or others.

## Examples

    # A context in apps/example_project/lib/example_project/notes.ex
    defmodule ExampleProject.Notes do
      def list_notes(repo), do: repo.all(ExampleProject.Notes.Note)
    end

---

*Consult [api-reference.md](api-reference.md) for complete listing*
