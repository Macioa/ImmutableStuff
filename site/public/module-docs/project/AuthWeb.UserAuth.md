# `AuthWeb.UserAuth`

Session sign-in for the auth app: logs users in and out, loads the current user from the
session or remember-me cookie, and guards routes and LiveViews.

## Examples

    plug(:fetch_current_user)
    plug(:require_authenticated_user)
    AuthWeb.UserAuth.log_in_user(conn, user, %{"remember_me" => "true"})

# `fetch_current_user`

Authenticates the user by looking into the session
and remember me token.

# `log_in_user`

Logs the user in.

It renews the session ID and clears the whole session
to avoid fixation attacks. See the renew_session
function to customize this behaviour.

It also sets a `:live_socket_id` key in the session,
so LiveView sessions are identified and automatically
disconnected on log out. The line can be safely removed
if you are not using LiveView.

# `log_in_user_json`

Logs the user in and returns the connection (does not redirect).
Used for JSON API endpoints.

# `log_out_user`

Logs the user out.

It clears all session data for safety. See renew_session.

# `log_out_user_json`

Logs the user out and returns JSON (does not redirect).

# `on_mount`

Handles mounting and authenticating the current_user in LiveViews.

## `on_mount` arguments

  * `:mount_current_user` - Assigns current_user
    to socket assigns based on user_token, or nil if
    there's no user_token or no matching user.

  * `:ensure_authenticated` - Authenticates the user from the session,
    and assigns the current_user to socket assigns based
    on user_token.
    Redirects to login page if there's no logged user.

  * `:redirect_if_user_is_authenticated` - Authenticates the user from the session.
    Redirects to signed_in_path if there's a logged user.

## Examples

Use the `on_mount` lifecycle macro in LiveViews to mount or authenticate
the current_user:

    defmodule AuthWeb.PageLive do
      use AuthWeb, :live_view

      on_mount {AuthWeb.UserAuth, :mount_current_user}
      ...
    end

Or use the `live_session` of your router to invoke the on_mount callback:

    live_session :authenticated, on_mount: [{AuthWeb.UserAuth, :ensure_authenticated}] do
      live "/profile", ProfileLive, :index
    end

# `redirect_if_user_is_authenticated`

Used for routes that require the user to not be authenticated.

# `require_authenticated_user`

Used for routes that require the user to be authenticated.

If you want to enforce the user email is confirmed before
they use the application at all, here would be a good place.

# `require_authenticated_user_api`

Used for API routes that require the user to be authenticated.
Returns JSON error instead of redirecting.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
