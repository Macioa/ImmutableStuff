# `ExampleProjectWeb`

The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.

This can be used in your application as:

    use ExampleProjectWeb, :controller
    use ExampleProjectWeb, :html

The definitions below will be executed for every controller,
component, etc, so keep them short and clean, focused
on imports, uses and aliases.

Do NOT define functions inside the quoted expressions
below. Instead, define additional modules and import
those modules here.

## Examples

    defmodule ExampleProjectWeb.NoteController do
      use ExampleProjectWeb, :controller

      def index(conn, _params), do: json(conn, %{notes: []})
    end

# `__using__`
*macro* 

When used, dispatch to the appropriate controller/view/etc.

# `channel`

Imports for use ExampleProjectWeb, :channel.

# `controller`

Imports and aliases for use ExampleProjectWeb, :controller.

# `router`

Imports for use ExampleProjectWeb, :router.

# `static_paths`

Static asset folders and files served from priv/static.

# `verified_routes`

Sets up ~p verified routes against this app's endpoint and router.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
