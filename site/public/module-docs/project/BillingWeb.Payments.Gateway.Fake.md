# `BillingWeb.Payments.Gateway.Fake`

A gateway that charges nothing, for tests and for dev before keys exist.

Checkouts open at a local URL and complete when `complete/1` marks them paid. Set it in config/test.exs, or in dev before keys exist:

    config :example_project_billing, :payments_gateway, BillingWeb.Payments.Gateway.Fake

## Examples

    {:ok, checkout} = BillingWeb.Payments.Gateway.Fake.checkout(%{provider: "fake"})
    BillingWeb.Payments.Gateway.Fake.complete(checkout.id)

# `complete`

Marks a fake checkout paid, as the provider would once the buyer pays; a subscription starts active

# `last_request`

The last checkout request sent, for assertions

# `set_subscription_status`

Sets a fake subscription's status, as a provider's webhook would report it

---

*Consult [api-reference.md](api-reference.md) for complete listing*
