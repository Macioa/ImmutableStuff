# `ExampleProjectMailerQueue`

The "mailer" queue. Its entry is in `config :imm_queue, queues_and_streams` (config/config.exs).
Add a worker with `immutable -add_worker <name> -queue mailer`.

## Examples

    ExampleProjectMailerQueue.send(%{to: "user@example.com"})
    ExampleProjectMailerQueue.send(%{to: "user@example.com"}, %{partition_key: "user_1"})

# `id`

The queue's id.

# `send`

Sends payload on this queue, with any extra message fields.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
