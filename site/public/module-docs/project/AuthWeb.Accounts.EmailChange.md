# `AuthWeb.Accounts.EmailChange`

Changing a signed-in user's email. Every account has one. While the server requires
two-factor (`require_2fa`), a new email is only saved once the code sent to it comes
back; otherwise it changes right away.

## Examples

    {:ok, _} = AuthWeb.Accounts.EmailChange.request(user, "new@example.com")
    AuthWeb.Accounts.EmailChange.confirm(user, "new@example.com", "123456")

# `confirm`

Saves a new email once the code sent to it is entered. The email counts as confirmed.

# `request`

Saves the new email, or emails a code to it first. Returns {:ok, user} or {:ok, :verify}.

# `verification_required?`

Whether a new email must be verified with a code before it is saved.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
