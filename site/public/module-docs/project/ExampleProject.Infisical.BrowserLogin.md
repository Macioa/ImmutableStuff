# `ExampleProject.Infisical.BrowserLogin`

Dev login without the Infisical CLI: opens <base_url>/login?callback_port=<port> and waits
for the Infisical web app to POST the session back to a one-shot listener on 127.0.0.1.

The session token (not any secret) is saved in the user's home dir so later starts reuse it
until it expires. Delete the file to log out.

## Examples

    token = ExampleProject.Infisical.BrowserLogin.token(settings)

# `login`

Opens the Infisical login page and waits for the session. Returns {:ok, token}.
Waits 5 minutes, or until the login arrives with `wait: :forever`.

# `token`

The saved session token, or a fresh browser login when there is none.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
