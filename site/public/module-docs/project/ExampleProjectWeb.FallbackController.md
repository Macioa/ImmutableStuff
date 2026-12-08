# `ExampleProjectWeb.FallbackController`

Translates controller action results into valid `Plug.Conn` responses.

See `Phoenix.Controller.action_fallback/1` for more details.

## Examples

    action_fallback(ExampleProjectWeb.FallbackController)

# `call`

Answers a plug error (status and message set by a plug in conn.private) as a JSON error.

# `call`

Turns a controller's error result (changeset, not found, status atom or plug error) into a JSON error response.

# `error_transform`

Maps a changeset, or a list of them, to its changes plus an errors map of field => reason.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
