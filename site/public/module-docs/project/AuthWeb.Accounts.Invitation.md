# `AuthWeb.Accounts.Invitation`

Ecto schema for an invitation: an emailed, single-use link that lets a new user register
(through Ithibati).

## Examples

    %AuthWeb.Accounts.Invitation{}
    |> AuthWeb.Accounts.Invitation.changeset(%{email: "ada@example.com"})

# `__ithibati_invitation__`

Returns metadata declared by `use Ithibati.Schema.Invitation`.

  * `:identifier` — the invitee identifier field name.
  * `:constraint` — the configured token-hash index name, or `nil` for Ecto's default name.
  * `:unique_index` — whether Ithibati should create that index.

# `changeset`

Casts and validates an invitation.

# `invitation_changeset`

Returns a changeset with the identifier validated, a token prepared and an expiry set.

Accepts a struct or changeset and an attributes map. The identifier is trimmed, lowercased,
required, checked against any configured format and limited to 254 graphemes. A valid changed
identifier is checked against existing accounts; a match adds a `:unclaimed` validation error.
That lookup is advisory: the account's unique index remains the final guarantee.

`addressed: false` builds an open invitation. It does not cast the identifier, so the invitee
chooses one on acceptance. A stored open invitation stays open without the option. Both
kinds cast `:note`, trimmed, blank as `nil`, at most 500 graphemes.

For a valid new invitation without a stored token digest, the changeset receives a plaintext
`:token` and its `:token_hash`. Updating an invitation with a stored digest preserves its token.

`:days` sets expiry relative to the current time. It defaults to seven days when no expiry
exists. Passing it for an existing invitation updates the expiry; omitting it preserves the
stored expiry. The token-hash unique constraint is declared on the returned changeset.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
