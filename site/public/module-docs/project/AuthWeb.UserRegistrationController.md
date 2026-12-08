# `AuthWeb.UserRegistrationController`

Browser pages for registering a user.

## Examples

    get("/users/register", UserRegistrationController, :new)
    post("/users/register", UserRegistrationController, :create)

# `create`

POST /users/register: creates the user, emails confirmation instructions and logs them in, or re-renders the form with errors.

# `new`

GET /users/register: renders the registration form.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
