# `AuthWeb`

The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.

This can be used in your application as:

    use AuthWeb, :controller
    use AuthWeb, :html

The definitions below will be executed for every controller,
component, etc, so keep them short and clean, focused
on imports, uses and aliases.

Do NOT define functions inside the quoted expressions
below. Instead, define additional modules and import
those modules here.

## Examples

    defmodule AuthWeb.NoteController do
      use AuthWeb, :controller

      def index(conn, _params), do: json(conn, %{notes: []})
    end

# `__using__`
*macro* 

When used, dispatch to the appropriate controller/view/etc.

# `channel`

Imports for use AuthWeb, :channel.

# `controller`

Imports and aliases for use AuthWeb, :controller.

# `router`

Imports for use AuthWeb, :router.

# `static_paths`

Static asset folders and files served from priv/static.

# `verified_routes`

Sets up ~p verified routes against this app's endpoint and router.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
