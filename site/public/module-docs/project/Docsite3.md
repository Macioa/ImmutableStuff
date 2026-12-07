# `Docsite3`

Docsite3 keeps the contexts that define your domain
and business logic.

Contexts are also responsible for managing your data, regardless
if it comes from the database, an external API or others.

## Examples

    # A context in apps/docsite3/lib/docsite3/notes.ex
    defmodule Docsite3.Notes do
      def list_notes(repo), do: repo.all(Docsite3.Notes.Note)
    end

---

*Consult [api-reference.md](api-reference.md) for complete listing*
