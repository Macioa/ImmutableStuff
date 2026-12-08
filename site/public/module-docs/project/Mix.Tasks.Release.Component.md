# `mix release.component`

Releases one component (`mix release <name>`) together with the databases it depends on,
so their repos start with it, and moves the release to a directory. A database joins only
when it is declared in `config :imm_release_manager, components:` (`db: {:my_app_db, db: []}`)
and the component reaches its app through `in_umbrella` deps. Others stay out. The release
is started as `bin/<name>` whichever databases it holds.

## Examples

    mix release.component web /release   # web, plus db when web depends on it
    mix release.component web            # prints the components it would release

# `components`

The component's name, then the names of the declared databases it depends on.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
