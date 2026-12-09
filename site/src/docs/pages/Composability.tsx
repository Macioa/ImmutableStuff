/**
 * The Composability docs page: the text of composability.md as written (one heading reworded),
 * with its banner, code examples and diagrams in the site theme.
 *
 * @module docs/pages/Composability
 * @example
 * ```tsx
 * <Composability />
 * ```
 */
import type { ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import { HigherOrderDiagram } from "./HigherOrderDiagram";
import { MirrorDiagram } from "./MirrorDiagram";
import "./dataflow.css";
import "./code.css";

const WIKI = "https://en.wikipedia.org/wiki/";

// Internal docs pages sit beside this one, at ../<key>/
const DETERMINISM = "../determinism/";

const MINCURRYPIPE = "https://github.com/Macioa/MinCurryPipe";

const ELIXIR = "https://elixir-lang.org/";

const REACT = "https://react.dev/";

const REDUX = "https://redux.js.org/";

const RENDER = "https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Wiki = ({ page, children }: { page: string; children: ReactNode }) => <Ext href={`${WIKI}${page}`}>{children}</Ext>;

const PIPE_ADMIN = `users = User
|> active()
|> with_role("admin")
|> Repo.all()`;

const PIPE_INSPECT = `users = User
|> active()
|> Repo.all()
|> IO.inspect(label: :active_users)`;

const FIB = `  def fib(n) when n >= 0,
    do: fibp(n, 0, 1)

  defp fibp(0, a, _b),
    do: a
  defp fibp(n, a, b) when n > 0,
    do: fibp(n - 1, b, a + b)`;

const USER_RENDER = `function UserRender({ name, email }: User {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}`;

const USER_COMPONENT = `<UserComponent
    onInit={
      pipe(
        userParams,
        FetchUser,
        SetUser(dispatch)
    )}

    userSelector={ SelectUser }

    renderComponent={ UserRender }
/>`;

export const Composability = () => (
  <div className="df-doc">
    <h2 className="df-subtitle">(in software)</h2>
    <img
      className="comp-banner"
      src="https://raw.githubusercontent.com/Macioa/MinCurryPipe/main/_logo_adjusted.png"
      alt="software composer image"
    />

    <h2>What is composability in software?</h2>
    <p>
      <Wiki page="Composability">Software Composability</Wiki> is the degree to which components of a software can be
      rearranged without additional process edits. There are a number of programming techniques across many different
      programming paradigms that can contribute to the composability of the software, but the most composable systems
      are usually{" "}
      <a href={DETERMINISM}>
        <strong>stateless</strong> and <strong>deterministic</strong>
      </a>{" "}
      and adhere to strict principles of <Wiki page="Modular_design">modular design</Wiki>.
    </p>

    <h3>Composability example</h3>
    <CodeBlock lang="elixir" code={PIPE_ADMIN} />
    <CodeBlock lang="elixir" code={PIPE_INSPECT} />
    <p className="df-caption">
      <em>
        Functions like Composable <Ext href="https://hexdocs.pm/ecto/Ecto.Query.html">Ecto queries</Ext> and{" "}
        <Ext href={ELIXIR}>Elixir</Ext>'s <Ext href="https://hexdocs.pm/elixir/IO.html#inspect/2">inspect</Ext> can be
        'popped' on and off of a pipe without
        modification of surrounding code
      </em>
    </p>

    <h2>Want to make car. But how?</h2>
    <p>
      I don't know of any language or framework that offers guaranteed high composability out of the box. Nearly all
      development tooling makes some attempt to achieve this type of system. The systems that rank the highest in this
      regard tend to combine system tooling with idioms or guidelines.
    </p>
    <p>
      Most techniques for highly composable systems center heavily on building small, focused, atomic units. This is a
      recurring concept in many forms of system design. In software, author <Wiki page="Robert_C._Martin">Bob Martin</Wiki>{" "}
      has coined this as the <Wiki page="Single-responsibility_principle">Single Responsibility Principle</Wiki>. It is
      also commonly referred to as <Wiki page="Separation_of_concerns">separation of concerns</Wiki>. By isolating or{" "}
      <Wiki page="Loose_coupling">decoupling</Wiki> the unique tasks a function performs, we improve its{" "}
      <a href={DETERMINISM}>apparent determinism</a> and reduce the likelihood of{" "}
      <Wiki page="Side_effect_(computer_science)">side-effects</Wiki>. As a bonus, with the right design patterns, we
      can gain composability — we make it easy to rearrange at both microscopic and macroscopic levels.
    </p>
    <p>
      Computer Scientist, <Wiki page="Barbara_Liskov">Barbara Liskov</Wiki>, provides a formal method to validate this
      "<Wiki page="Behavioral_subtyping">behavioral correctness</Wiki>" with the{" "}
      <Wiki page="Liskov_substitution_principle">Liskov Substitution Principle</Wiki>. In short, we design subtypes so
      they can fully replace their parent types without altering the program’s "correct" behavior.
    </p>
    <p>
      Techniques like <Wiki page="Dependency_injection">Dependency Injection</Wiki> can help us achieve this correctness
      without code redundancy by separating what code does from what it needs.
    </p>
    <p>
      <Wiki page="Pipeline_(computing)">Pipelining</Wiki> is another good example of a programming technique that
      improves composability. When implemented at a system level or coupled with techniques like{" "}
      <Wiki page="Currying">currying</Wiki>, pipelining passes the result of one function directly into the next
      function. When performed with interfaces designed for pipelining, pipelines become a great example of composable
      code <em>(see <Ext href={ELIXIR}>elixir</Ext> example above)</em>, allowing simple code changes for simple process changes.
    </p>

    <h2>Composability in <Ext href={ELIXIR}>Elixir</Ext></h2>
    <p>
      <Ext href={ELIXIR}>Elixir</Ext> is a <Wiki page="Functional_programming">functional programming</Wiki> language
      with built-in implicit <Ext href="https://hexdocs.pm/elixir/Kernel.html#%7C%3E/2">pipelining</Ext> so it provides
      high composability inherently. We can use design patterns like the{" "}
      <Wiki page="Pipeline_(software)">pipeline pattern</Wiki> described above to improve that composability
      further.
    </p>
    <p>
      <Wiki page="Pattern_matching">Pattern Matching</Wiki> and{" "}
      <Ext href="https://hexdocs.pm/elixir/main/patterns-and-guards.html">guard clauses</Ext> in{" "}
      <Ext href={ELIXIR}>Elixir</Ext> can also be used
      to improve the specificity of our functions by separating edge cases and error handling from our primary function
      specification.
    </p>
    <CodeBlock lang="elixir" code={FIB} />
    <p className="df-caption">
      <em>
        <Wiki page="Fibonacci_sequence">Fibonacci</Wiki> Pattern in <Ext href={ELIXIR}>Elixir</Ext> - <Wiki page="Pattern_matching">Pattern Matching</Wiki>,{" "}
        <Ext href="https://hexdocs.pm/elixir/main/patterns-and-guards.html">guard clauses</Ext>, and{" "}
        <Wiki page="Tail_call_optimization">Tail Call Optimization</Wiki> allow us to break this sequence down into its
        most atomic level while maintaining <Wiki page="Big_O_notation">O(1)</Wiki> <Wiki page="Space_complexity">spatial complexity</Wiki>.
      </em>
    </p>

    <h2>
      Composability in <Ext href={REACT}>React</Ext> / <Ext href={REDUX}>Redux</Ext>
    </h2>
    <p>
      Like most UI development frameworks, <Ext href={REACT}>React</Ext> offers a reusable component system that offers some degree of
      composability out of the box. It has functional paradigms that allow the creation of{" "}
      <a href={DETERMINISM}>deterministic</a> <Ext href={RENDER}>render components</Ext>, a key ingredient for our composable front end.
    </p>
    <CodeBlock lang="tsx" code={USER_RENDER} />
    <p className="df-caption">
      <em>
        Example <Ext href={RENDER}>Render Component</Ext> in <Ext href={REACT}>React</Ext>. We <Wiki page="Assignment_(computer_science)">deconstruct</Wiki> the name and
        email properties from a user and provide an <Wiki page="HTML">HTML</Wiki> definition for them
      </em>
    </p>
    <p>
      <Ext href={REDUX}>Redux</Ext> substantially increases the composability of <Ext href={REACT}>React</Ext>,
      particularly when used with <Wiki page="Higher-order_function">Higher Order</Wiki> /{" "}
      <Ext href={RENDER}>Render</Ext> patterns. When designed in this manner our
      front-end architecture starts to mirror our back-end{" "}
      <Wiki page="Model%E2%80%93view%E2%80%93controller">MVC</Wiki> pattern:
    </p>
    <figure className="df-figure">
      <MirrorDiagram />
    </figure>
    <figure className="df-figure">
      <HigherOrderDiagram />
    </figure>
    <p className="df-caption">
      <em>
        <Wiki page="Higher-order_function">Higher order</Wiki> patterns provide high{" "}
        <Wiki page="Separation_of_concerns">separation of concerns</Wiki>. In a basic example, in order to render a User, we must
        fetch the user data, set the user's data in state, then retrieve and render the data.
      </em>
    </p>
    <p>In this pattern we break each task into an atomic function:</p>
    <ul>
      <li>fetching - Request Library Function</li>
      <li>
        set/retrieve state - <Ext href={REDUX}>Redux</Ext>{" "}
        <Ext href="https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers">Reducers</Ext> /{" "}
        <Ext href="https://redux.js.org/usage/deriving-data-selectors">Selectors</Ext>
      </li>
      <li>
        render - <Ext href={RENDER}>Render Component</Ext>
      </li>
    </ul>
    <p>
      Then we can <em>compose</em> these tasks to create our <Wiki page="Higher-order_function">Higher Order</Wiki> Component. We can combine a form of{" "}
      <Wiki page="Dependency_injection">dependency injection</Wiki> with{" "}
      <Ext href={MINCURRYPIPE}>javascript pipelining</Ext> to maximize our composability, turning the UserComponent into
      a thin routing layer.
    </p>
    <CodeBlock lang="tsx" code={USER_COMPONENT} />
    <p className="df-caption">
      <em>
        In this example, the custom-made <Wiki page="Higher-order_function">Higher Order</Wiki>{" "}
        <strong>UserComponent</strong> is designed to maximize composability and customization. The{" "}
        <Wiki page="Imperative_programming">imperative process</Wiki> is described with concise{" "}
        <Ext href={MINCURRYPIPE}>pipelining</Ext> patterns. The tasks this component performs achieve advanced{" "}
        <Wiki page="Loose_coupling">decoupling</Wiki> through <Wiki page="Dependency_injection">dependency injection</Wiki>{" "}
        and pipeline design patterns. We don't need to see the definition of UserComponent to understand or alter its
        behavior. Any aspect of this component's behavior can be swapped without further code edits. Atomic elements can
        be recomposed to quickly create new components. In addition, we provide clean separation between our{" "}
        <Wiki page="Imperative_programming">imperative</Wiki> and{" "}
        <Wiki page="Declarative_programming">declarative</Wiki> code
      </em>
    </p>
  </div>
);
