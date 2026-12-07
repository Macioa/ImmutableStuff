# ExampleProject.Umbrella

Phoenix umbrella application with React frontend.

## Structure

- `apps/example_project/` - Domain Lib (Elixir + TS) ([repository](false/example_project_lib.git))
- `apps/example_project_ui/` - React/TypeScript frontend ([repository](false/example_project_ui.git))
- `apps/example_project_web/` - Phoenix API interface ([repository](false/example_project_web.git))

## Repositories

- [Umbrella Repository](false/example_project_umbrella.git)
- [Lib Repository](false/example_project_lib.git)
- [UI Repository](false/example_project_ui.git)
- [API Repository](false/example_project_web.git)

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