# `AuthWeb.InvitationJSONController`

Lists, sends and withdraws invitations for operators.

## Examples

    get("/invitations", InvitationJSONController, :index)
    post("/invitations", InvitationJSONController, :create)
    delete("/invitations/:id", InvitationJSONController, :delete)

# `create`

POST /api/invitations: creates an invitation and emails its link.

# `delete`

DELETE /api/invitations/:id: revokes an invitation.

# `index`

GET /api/invitations: lists invitations.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
