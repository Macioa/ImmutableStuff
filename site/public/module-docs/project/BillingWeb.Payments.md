# `BillingWeb.Payments`

Plans, subscriptions, purchases and payments, per billing account.

Each auth account has at most one billing account (created on first use). The account tree is
read from auth, never copied:

  * a plan with no billing account is offered to every account; an account's own plan is offered
    to it and every subaccount below it;
  * a subscription or purchase covers the account that holds it, and its subaccounts too when its
    plan's coverage is "subtree";
  * the master (root) account is the tenant mishka_pay sees, so keys and webhooks are per master.

A user may buy for, or add plans to, an account they own or that sits below one they own.
Provider state is read back, never trusted from a webhook (mishka_pay's rule).

## Examples

    BillingWeb.Payments.list_subscription_plans(account_id)
    BillingWeb.Payments.entitlements(account_id)
    BillingWeb.Payments.checkout(user, %{"kind" => "subscription", "plan_id" => plan_id, "account_id" => account_id})

# `account_chain`

The account and its ancestors, nearest first

# `account_id`

The auth account a billing account belongs to

# `active_subscriptions`

Subscriptions that give the account access now: held by the account, or by an ancestor whose
plan covers its subtree. Active or trialing, as mishka_pay's Subscribed check counts them; a
trial counts until trial_end.

# `billing_account!`

The account's billing account, created from the auth account on first use

# `can_manage?`

true when the user owns the account or one of its ancestors

# `cancel_subscription`

Cancels a subscription at its provider and stores the status it answers

# `checkout`

Opens a checkout for a plan: records a pending subscription or purchase and its payment, asks
the gateway for the provider's page and stores where to send the buyer.

# `create_plan`

Adds a plan for an account (offered to it and its subaccounts), or for everyone when account_id is nil

# `entitlements`

Everything that covers the account now

# `get_payment`

The payment with this id, or nil

# `get_plan`

The plan of a kind (subscription or purchase) by id, or nil

# `list_payments`

The account's payments, newest first; [] when it has no billing account

# `list_purchase_plans`

Active one-time purchase plans offered to the account: global ones and those held by it or an ancestor

# `list_subscription_plans`

Active subscription plans offered to the account: global ones and those held by it or an ancestor

# `offered_plan`

The plan when the account may buy it: global, or held by the account or an ancestor

# `purchases`

Paid purchases that cover the account: its own, or an ancestor's with subtree coverage

# `refund`

Refunds a paid payment through its provider; a refunded purchase no longer covers anything

# `sync_payment`

Reads a payment's checkout again and stores what it reports, on the payment and what it paid for

# `sync_provider_ids`

Syncs every payment and subscription a webhook's ids (checkout, payment or subscription) point at

# `sync_subscription`

Reads a subscription again from its provider and stores its status and periods

# `tenant`

The master (root) account id, the tenant payment keys belong to

---

*Consult [api-reference.md](api-reference.md) for complete listing*
