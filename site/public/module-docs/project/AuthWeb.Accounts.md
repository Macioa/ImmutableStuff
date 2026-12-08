# `AuthWeb.Accounts`

The Accounts context.

## Examples

    {:ok, user} = AuthWeb.Accounts.register_user(%{email: "ada@example.com", password: "a long password"})
    AuthWeb.Accounts.get_user_by_email_and_password("ada@example.com", "a long password")

# `apply_user_email`

Emulates that the email will change without actually changing
it in the database.

## Examples

    iex> apply_user_email(user, "valid password", %{email: ...})
    {:ok, %User{}}

    iex> apply_user_email(user, "invalid password", %{email: ...})
    {:error, %Ecto.Changeset{}}

# `change_user_email`

Returns an %Ecto.Changeset{} for changing the user email.

## Examples

    iex> change_user_email(user)
    %Ecto.Changeset{data: %User{}}

# `change_user_password`

Returns an %Ecto.Changeset{} for changing the user password.

## Examples

    iex> change_user_password(user)
    %Ecto.Changeset{data: %User{}}

# `change_user_registration`

Returns an %Ecto.Changeset{} for tracking user changes.

## Examples

    iex> change_user_registration(user)
    %Ecto.Changeset{data: %User{}}

# `claim_first_account`

Appends the first-account claim to a multi whose `:account` step inserts a user.

The first account becomes the admin holding the "invitations" tag. With
`config :ithibati, initial_claim: :operator_code` (prod) only a sign-up that
carries the operator's proof claims; elsewhere the first sign-up of any kind does.

# `cleanup_expired_oauth_states`

Cleans up expired OAuth states.

# `confirm_user`

Confirms a user by the given token.

If the token matches, the user account is marked as confirmed
and the token is deleted.

# `create_oauth_state`

Creates an OAuth state for CSRF protection.

# `delete_oauth_token`

Deletes an OAuth token for a user and provider.

# `delete_user_session_token`

Deletes the signed token with the given context.

# `deliver_user_confirmation_instructions`

Delivers the confirmation email instructions to the given user.

## Examples

    iex> deliver_user_confirmation_instructions(user, &url(~p"/users/confirm/#{&1}"))
    {:ok, %{to: ..., body: ...}}

    iex> deliver_user_confirmation_instructions(confirmed_user, &url(~p"/users/confirm/#{&1}"))
    {:error, :already_confirmed}

# `deliver_user_reset_password_instructions`

Delivers the reset password email to the given user.

## Examples

    iex> deliver_user_reset_password_instructions(user, &url(~p"/users/reset_password/#{&1}"))
    {:ok, %{to: ..., body: ...}}

# `deliver_user_update_email_instructions`

Delivers the update email instructions to the given user.

## Examples

    iex> deliver_user_update_email_instructions(user, current_email, &url(~p"/users/settings/confirm_email/#{&1}"))
    {:ok, %{to: ..., body: ...}}

# `generate_user_session_token`

Generates a session token.

# `get_oauth_token`

Gets an OAuth token for a user and provider.

# `get_user!`

Gets a single user.

Raises Ecto.NoResultsError if the User does not exist.

## Examples

    iex> get_user!(123)
    %User{}

    iex> get_user!(456)
    ** (Ecto.NoResultsError)

# `get_user_by_email`

Gets a user by email.

## Examples

    iex> get_user_by_email("foo@example.com")
    %User{}

    iex> get_user_by_email("unknown@example.com")
    nil

# `get_user_by_email_and_password`

Gets a user by email and password.

## Examples

    iex> get_user_by_email_and_password("foo@example.com", "correct_password")
    %User{}

    iex> get_user_by_email_and_password("foo@example.com", "invalid_password")
    nil

# `get_user_by_oauth_provider`

Gets a user by OAuth provider and provider user ID.
Returns the user if found, nil otherwise.

# `get_user_by_reset_password_token`

Gets the user by reset password token.

## Examples

    iex> get_user_by_reset_password_token("validtoken")
    %User{}

    iex> get_user_by_reset_password_token("invalidtoken")
    nil

# `get_user_by_session_token`

Gets the user with the given signed token.

# `operator_claim?`

Whether the first account needs the operator code from the setup task.

# `register_user`

Registers a user.

## Examples

    iex> register_user(%{field: value})
    {:ok, %User{}}

    iex> register_user(%{field: bad_value})
    {:error, %Ecto.Changeset{}}

# `reset_user_password`

Resets the user password.

## Examples

    iex> reset_user_password(user, %{password: "new long password", password_confirmation: "new long password"})
    {:ok, %User{}}

    iex> reset_user_password(user, %{password: "valid", password_confirmation: "not the same"})
    {:error, %Ecto.Changeset{}}

# `revoke_all_user_sessions`

Revokes every session of the user and disconnects their sockets.

# `set_user_password`

Changes the password, or sets the first one on a passkey-only account.

Only an existing password has to be confirmed with the current one.

# `update_user_email`

Updates the user email using the given token.

If the token matches, the user email is updated and the token is deleted.
The confirmed_at date is also updated to the current time.

# `update_user_password`

Updates the user password.

## Examples

    iex> update_user_password(user, "valid password", %{password: ...})
    {:ok, %User{}}

    iex> update_user_password(user, "invalid password", %{password: ...})
    {:error, %Ecto.Changeset{}}

# `upsert_oauth_token`

Stores or updates an OAuth token for a user.

# `user_access`

The tag and group ids the user holds, for the claims of an API access token. A tag granted
through a group only counts while that group still contains it.

# `user_has_access?`

Returns true when the user holds any of the given tags or groups.

Grants made through a group only count while that group still contains the tag.

# `validate_oauth_state`

Validates and consumes an OAuth state.
Returns :ok if valid, :error if invalid or expired.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
