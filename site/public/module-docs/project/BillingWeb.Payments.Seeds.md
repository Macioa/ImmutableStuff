# `BillingWeb.Payments.Seeds`

Example billing data, every price $0.01. Plans are offered to every account. The demo user
demo@example.com owns Acme, which has two subaccounts, East and West:

  * individual subscription: Individual Monthly (coverage self) on Acme East, 2 payments
  * account subscription: Team Monthly (coverage subtree) on Acme, covers East and West, 1 payment
  * individual purchase: Single Report (self) on Acme West, 1 payment
  * account purchase: Team Toolkit (subtree) on Acme, covers East and West, 1 payment

Running it again adds only what is missing.

## Examples

    BillingWeb.Payments.Seeds.run()

# `run`

Seeds the plan catalog, a sample account tree and its subscriptions, purchases and payments

# `seed_plans`

Only the plans: the catalog every account is offered

---

*Consult [api-reference.md](api-reference.md) for complete listing*
