# `Docsite3JobsQueue`

The "jobs" queue. Its entry is in `config :imm_queue, queues_and_streams` (config/config.exs).
Add a worker with `immutable -add_worker <name> -queue jobs`.

## Examples

    Docsite3JobsQueue.send(%{to: "user@example.com"})
    Docsite3JobsQueue.send(%{to: "user@example.com"}, %{partition_key: "user_1"})

# `id`

# `send`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
