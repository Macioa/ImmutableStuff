# `BillingWeb`

The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.

This can be used in your application as:

    use BillingWeb, :controller
    use BillingWeb, :html

The definitions below will be executed for every controller,
component, etc, so keep them short and clean, focused
on imports, uses and aliases.

Do NOT define functions inside the quoted expressions
below. Instead, define additional modules and import
those modules here.

## Examples

    defmodule BillingWeb.NoteController do
      use BillingWeb, :controller

      def index(conn, _params), do: json(conn, %{notes: []})
    end

# `__using__`
*macro* 

When used, dispatch to the appropriate controller/view/etc.

# `channel`

Imports for use BillingWeb, :channel.

# `controller`

Imports and aliases for use BillingWeb, :controller.

# `router`

Imports for use BillingWeb, :router.

# `static_paths`

Static asset folders and files served from priv/static.

# `verified_routes`

Sets up ~p verified routes against this app's endpoint and router.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
