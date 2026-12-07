# Docsite3.Umbrella

Phoenix umbrella application with React frontend.

## Structure

- `apps/docsite3/` - Domain Lib (Elixir + TS) ([repository](false/docsite3_lib.git))
- `apps/docsite3_ui/` - React/TypeScript frontend ([repository](false/docsite3_ui.git))
- `apps/docsite3_web/` - Phoenix API interface ([repository](false/docsite3_web.git))

## Repositories

- [Umbrella Repository](false/docsite3_umbrella.git)
- [Lib Repository](false/docsite3_lib.git)
- [UI Repository](false/docsite3_ui.git)
- [API Repository](false/docsite3_web.git)

## Development

```bash
mix setup
mix phx.server
```

Visit [localhost:4000](http://localhost:4000)

## Formatting

```bash
mix format
```

## Database

```bash
mix ecto.migrate
mix ecto.gen.migration create_table_name
```

## Docker

```bash
docker-compose up
```

---

*Generated with [ImmutableStack](https://www.immutablestack.com)*