# `AuthWeb.UIUrl`

Links in auth emails open the UI, not the auth app: `?reset=`, `?confirm=` and
`?invite=`. The UI runs on one of the origins CORS already allows, so the request's
origin is used when it is one of them.

## Examples

    AuthWeb.UIUrl.link(conn, "reset", token)
    # => "http://localhost:5173/?reset=<token>"

# `link`

The UI link that carries a token as the given query param, e.g. /?reset=token.

# `origin`

The UI origin to link to: the request origin when CORS allows it, else the first allowed origin or the endpoint URL.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
