/**
 * The React & LiveView docs page: why the generators write React rather than LiveView, how the
 * generated live data follows LiveView patterns, a React example streaming posts over SSE, and the
 * two file change that shows the same generated stream in a LiveView.
 *
 * @module docs/pages/LiveView
 * @example
 * ```tsx
 * <LiveView />
 * ```
 */
import type { ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import "./dataflow.css";
import "./code.css";

const LIVEVIEW = "https://hexdocs.pm/phoenix_live_view/";

const SSE = "https://en.wikipedia.org/wiki/Server-sent_events";

const REACT = "https://react.dev/";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const STREAM = `# lib/my_app_web/live/post_live/stream.ex (generated)
defmodule MyAppWeb.PostLive.Stream do
  import Phoenix.LiveView, only: [connected?: 1, stream: 3, stream_insert: 3, stream_delete: 3]

  alias MyApp.Post
  alias MyApp.Posts

  def mount(_params, _session, socket) do
    if connected?(socket), do: Posts.subscribe_posts()
    {:ok, stream(socket, :posts, Posts.all_posts())}
  end

  def handle_info({:created, [%Post{} | _] = posts}, socket),
    do: {:noreply, Enum.reduce(posts, socket, &stream_insert(&2, :posts, &1))}

  def handle_info({:deleted, [%Post{} | _] = posts}, socket),
    do: {:noreply, Enum.reduce(posts, socket, &stream_delete(&2, :posts, &1))}

  def handle_info(_message, socket), do: {:noreply, socket}
end`;

const SSE_PLUG = `# lib/my_app_web/live/post_live/sse.ex (generated)
defmodule MyAppWeb.PostLive.SSE do
  use Plug.Builder

  alias MyApp.Posts
  alias MyAppWeb.LiveSSE
  alias MyAppWeb.PostJSON
  alias MyAppWeb.PostLive.Stream, as: Callbacks

  plug(:mount)

  def mount(conn, _opts),
    do: LiveSSE.run(conn, Callbacks, :posts, &PostJSON.transform/1, &Posts.unsubscribe_posts/0)
end

# router.ex (generated)
scope "/sse", MyAppWeb do
  get("/post", PostLive.SSE, [])
end`;

const REACT_LIVE = `// lib/typescript/requests/PostLive.tsx (generated)
export const handleInfo = (message: PostStreamOp, dispatch: Dispatch) => {
  switch (message.op) {
    case "mount":
      return dispatch(mountPosts(message.items));
    case "insert":
      return dispatch(insertPosts({ posts: message.items, at: message.at ?? undefined }));
    case "delete":
      return dispatch(removePosts(message.ids));
  }
};

export const usePostsLive = (dispatch: Dispatch) => {
  const onMessage = useCallback((message: PostStreamOp) => handleInfo(message, dispatch), [dispatch]);
  return useLiveStream("../sse/post", onMessage);
};`;

const REACT_PAGE = `// a React page
export const Posts = () => {
  const dispatch = useDispatch(),
    posts = useSelector(selectPosts),
    _connected = usePostsLive(dispatch);

  return (
    <ul>
      {posts.map(({ id, title }) => <li key={id}>{title}</li>)}
    </ul>
  );
};`;

const LIVE_INDEX = `# 1. new: lib/my_app_web/live/post_live/index.ex
defmodule MyAppWeb.PostLive.Index do
  use MyAppWeb, :live_view

  defdelegate mount(params, session, socket), to: MyAppWeb.PostLive.Stream
  defdelegate handle_info(message, socket), to: MyAppWeb.PostLive.Stream

  def render(assigns) do
    ~H"""
    <ul id="posts" phx-update="stream">
      <li :for={{dom_id, post} <- @streams.posts} id={dom_id}>{post.title}</li>
    </ul>
    """
  end
end`;

const LIVE_ROUTE = `# 2. router.ex: one line in a browser scope
scope "/", MyAppWeb do
  pipe_through :browser
  live "/posts", PostLive.Index
end`;

export const LiveView = () => (
  <div className="df-doc">
    <h2 className="df-subtitle">(in Immutable Stack)</h2>
    <p>
      The Immutable Stack renders with <Ext href={REACT}>React</Ext>, and every generated server module is written so
      that a <Ext href={LIVEVIEW}>Phoenix LiveView</Ext> can use it as is. The two sit side by side: a LiveView page can
      show the same live data as a React page, from the same code.
    </p>

    <h2>Why the generators do not write LiveView</h2>
    <p>
      The generators do not generate LiveView, because most models are already trained on LiveView. An agent can write a
      good LiveView page from a prompt alone, so the generators are focused on the ImmutableStack pieces models are not
      trained on - providing a static anchor for the generation.
    </p>

    <h2>Generated code follows LiveView patterns</h2>
    <p>
      The generated live data is LiveView callbacks. Each entity's <code>Live.Stream</code> module mounts the current
      records into a stream, then applies each broadcast change in <code>handle_info</code>, exactly as a LiveView would.
      For <Ext href={REACT}>React</Ext>, the <code>Live.SSE</code> plug runs those callbacks over{" "}
      <Ext href={SSE}>Server-Sent Events</Ext> and sends each change as JSON where LiveView would send an HTML diff.
    </p>
    <p>
      Because of that, LiveView pages can be easily added as standalone apps (a web app of their own in the umbrella) or
      embedded into existing apps, next to the generated routes.
    </p>

    <h2>Example: a React page with live data</h2>
    <p>
      Generating a <code>Post</code> entity with live data writes the stream callbacks, the SSE plug and its route:
    </p>
    <CodeBlock lang="elixir" code={STREAM} />
    <CodeBlock lang="elixir" code={SSE_PLUG} />
    <p>
      On the client, the generated live request opens <code>/sse/post</code> and applies each stream op to the same
      Redux slice the REST requests fill, so a page only selects the posts:
    </p>
    <CodeBlock lang="ts" code={REACT_LIVE} />
    <CodeBlock lang="tsx" code={REACT_PAGE} />

    <h2>Reusing it in a LiveView: two files</h2>
    <p>
      A LiveView reuses the generated <code>PostLive.Stream</code> without changing it. Add one module that delegates to
      it and renders the stream, and one route:
    </p>
    <CodeBlock lang="elixir" code={LIVE_INDEX} />
    <CodeBlock lang="elixir" code={LIVE_ROUTE} />
    <p>
      Both pages now show the same posts and update together: a post created from either one is broadcast once, then
      reaches the React page as JSON and the LiveView page as an HTML diff.
    </p>
  </div>
);
