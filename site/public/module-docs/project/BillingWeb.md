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

# `controller`

# `router`

# `static_paths`

# `verified_routes`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
