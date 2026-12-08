# `BillingWeb.Payments.Gateway`

The payment processor billing calls. The default adapter is `BillingWeb.Payments.Gateway.MishkaPay`
(Stripe and PayPal through mishka_pay). Write another module with these callbacks and set it:

    config :example_project_billing, :payments_gateway, MyAdapter

Answers follow mishka_pay's structs: statuses are strings of MishkaPay.Payment's and
MishkaPay.Subscription's statuses.

## Examples

    BillingWeb.Payments.Gateway.providers()
    BillingWeb.Payments.Gateway.refund("stripe", payment_id, tenant)

# `checkout`

```elixir
@type checkout() :: %{id: String.t(), url: String.t()}
```

# `checkout_request`

```elixir
@type checkout_request() :: %{
  provider: String.t(),
  tenant: String.t(),
  mode: :payment | :subscription,
  reference: String.t(),
  name: String.t(),
  description: String.t() | nil,
  amount: Decimal.t(),
  currency: String.t(),
  interval: String.t() | nil,
  interval_count: pos_integer() | nil,
  trial_days: non_neg_integer() | nil,
  success_url: String.t(),
  cancel_url: String.t(),
  customer_email: String.t() | nil
}
```

What a checkout sells: built by BillingWeb.Payments from a plan and a payment row

# `checkout_status`

```elixir
@type checkout_status() :: %{
  status: String.t(),
  payment_id: String.t() | nil,
  subscription_id: String.t() | nil
}
```

# `subscription_status`

```elixir
@type subscription_status() :: %{
  status: String.t(),
  current_period_start: DateTime.t() | nil,
  current_period_end: DateTime.t() | nil,
  cancel_at_period_end: boolean(),
  canceled_at: DateTime.t() | nil,
  trial_end: DateTime.t() | nil
}
```

# `cancel_subscription`

```elixir
@callback cancel_subscription(
  provider :: String.t(),
  subscription_id :: String.t(),
  tenant :: String.t()
) ::
  {:ok, subscription_status()} | {:error, term()}
```

# `checkout`

```elixir
@callback checkout(checkout_request()) :: {:ok, checkout()} | {:error, term()}
```

# `fetch_checkout`

```elixir
@callback fetch_checkout(
  provider :: String.t(),
  checkout_id :: String.t(),
  tenant :: String.t()
) ::
  {:ok, checkout_status()} | {:error, term()}
```

# `fetch_subscription`

```elixir
@callback fetch_subscription(
  provider :: String.t(),
  subscription_id :: String.t(),
  tenant :: String.t()
) ::
  {:ok, subscription_status()} | {:error, term()}
```

# `providers`

```elixir
@callback providers() :: [String.t()]
```

# `refund`

```elixir
@callback refund(provider :: String.t(), payment_id :: String.t(), tenant :: String.t()) ::
  :ok | {:error, term()}
```

# `cancel_subscription`

Cancels a subscription at the provider with the tenant's keys

# `checkout`

Opens a provider checkout for the request and answers its id and url

# `fetch_checkout`

Reads a checkout's current state from the provider with the tenant's keys

# `fetch_subscription`

Reads a subscription's status and periods from the provider with the tenant's keys

# `impl`

The configured gateway adapter (:payments_gateway), MishkaPay by default

# `providers`

Provider ids the adapter can check out with

# `refund`

Refunds a provider payment with the tenant's keys

---

*Consult [api-reference.md](api-reference.md) for complete listing*
