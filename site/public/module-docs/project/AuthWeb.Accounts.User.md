# `AuthWeb.Accounts.User`

Ecto schema for a user (through Ithibati): email, hashed password, confirmation and the
changesets for registering and changing them.

## Examples

    %AuthWeb.Accounts.User{}
    |> AuthWeb.Accounts.User.registration_changeset(%{email: "ada@example.com", password: "a long password"})
    AuthWeb.Accounts.User.valid_password?(user, "a long password")

# `t`

```elixir
@type t() :: %AuthWeb.Accounts.User{
  __meta__: term(),
  access_entries: [AuthWeb.Accounts.UserAccess.t()] | nil,
  access_tags: [map()] | nil,
  accounts: [AuthWeb.Accounts.Account.t()] | nil,
  confirmed_at: DateTime.t() | nil,
  current_password: term(),
  email: String.t() | nil,
  email_otp_enabled_at: DateTime.t() | nil,
  hashed_password: String.t() | nil,
  id: Ecto.UUID.t() | nil,
  inserted_at: DateTime.t() | nil,
  passkeys: term(),
  password: term(),
  recovery_codes: term(),
  sessions: term(),
  totp_enabled_at: DateTime.t() | nil,
  totp_last_used_at: DateTime.t() | nil,
  totp_secret: binary() | nil,
  two_factor_enabled: boolean(),
  updated_at: DateTime.t() | nil
}
```

# `__ithibati__`

Returns metadata declared by `use Ithibati.Schema.User`.

  * `:identifier` — the identifier field name.
  * `:constraint` — the configured identifier-index name, or `nil` for Ecto's default name.
  * `:unique_index` — whether Ithibati should create that index.

A named index can be managed by Ithibati or by the application; `:constraint` does not select
which one manages it.

# `confirm_changeset`

Confirms the account by setting confirmed_at.

# `email_changeset`

A user changeset for changing the email.

It requires the email to change otherwise an error is added.

# `identifier_changeset`

Returns a changeset with the account identifier cast, normalized and validated.

Accepts a struct or changeset and an attributes map. Validation requires the identifier,
checks the configured regex when present, and limits it to 254 graphemes. The changeset
also declares the identifier's unique constraint; the database enforces it on insert or update.

Compose this into the application's changeset before validating additional fields.

# `passkey_display_name`

Returns the display name for passkey registration, or `nil` to use the identifier.

Override this function when the application has a separate display field:

    def passkey_display_name(account), do: account.name

A `nil` result falls back to the identifier in `Ithibati.Schema.User.credential_user/1`.

# `password_changeset`

A user changeset for changing the password.

## Options

  * :hash_password - Hashes the password so it can be stored securely
    in the database and ensures the password field is cleared to prevent
    leaks in the logs. If password hashing is not needed and clearing the
    password field is not desired (like when using this changeset for
    validations on a LiveView form), this option can be set to false.
    Defaults to true.

# `registration_changeset`

A user changeset for registration.

It is important to validate the length of both email and password.
Otherwise databases may truncate the email without warnings, which
could lead to unpredictable or insecure behaviour. Long passwords may
also be very expensive to hash for certain algorithms.

## Options

  * :hash_password - Hashes the password so it can be stored securely
    in the database and ensures the password field is cleared to prevent
    leaks in the logs. If password hashing is not needed and clearing the
    password field is not desired (like when using this changeset for
    validations on a LiveView form), this option can be set to false.
    Defaults to true.

  * :validate_email - Validates the uniqueness of the email, in case
    you don't want to validate the uniqueness of the email (like when
    using this changeset for validations on a LiveView form before
    submitting the form), this option can be set to false.
    Defaults to true.

# `valid_password?`

Verifies the password.

If there is no user or the user doesn't have a password, we call
Pbkdf2.no_user_verify/1 to avoid timing attacks.

# `validate_current_password`

Validates the current password otherwise adds an error to the changeset.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
