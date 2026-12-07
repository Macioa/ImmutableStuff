/**
 * The Determinism docs page: the text of determinism.md as written, with its banner, code
 * example and state transitions in the site theme.
 *
 * @module docs/pages/Determinism
 * @example
 * ```tsx
 * <Determinism />
 * ```
 */
import type { ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import { StateFlow } from "./StateFlow";
import "./dataflow.css";
import "./code.css";

const WIKI = "https://en.wikipedia.org/wiki/";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Wiki = ({ page, children }: { page: string; children: ReactNode }) => <Ext href={`${WIKI}${page}`}>{children}</Ext>;

// A bold wiki link, as **[term](...)** in the article
const BWiki = ({ page, children }: { page: string; children: ReactNode }) => (
  <Wiki page={page}>
    <strong>{children}</strong>
  </Wiki>
);

const React_ = ({ bold }: { bold?: boolean }) =>
  bold ? <BWiki page="React_(software)">React</BWiki> : <Wiki page="React_(software)">React</Wiki>;

const Redux = ({ bold }: { bold?: boolean }) =>
  bold ? <BWiki page="Redux_(JavaScript_library)">Redux</BWiki> : <Wiki page="Redux_(JavaScript_library)">Redux</Wiki>;

const Elixir = ({ bold }: { bold?: boolean }) =>
  bold ? <BWiki page="Elixir_(programming_language)">Elixir</BWiki> : <Wiki page="Elixir_(programming_language)">Elixir</Wiki>;

const Phoenix = () => <Wiki page="Phoenix_(web_framework)">Phoenix</Wiki>;

const FP = () => <Wiki page="Functional_programming">Functional Programming</Wiki>;

const JS_EXAMPLE = `// Create object to use as reference
const myReferenceObject = { value: 1 };
// This function can alter external or out-of-scope behavior
const SideEffectFn = (reference) => {
  reference.value += 1;
  return reference.value;
};
// Our non-deterministic function
const MyFn = async (reference) => {
  // delay 1 millisecond
  await new Promise((resolve) => setTimeout(resolve, 1));
  // execute after 1 millisecond
  reference.value += 1;
  return reference.value;
};

const Main = async () => {
  // MyFn(myReferenceObject) is called twice with the same input but yields different behavior
  const R1 = MyFn(myReferenceObject);
  console.log(await R1);
  // (1 + 1) = 2

  const R2 = MyFn(myReferenceObject);
  SideEffectFn(myReferenceObject);
  console.log(await R2);
  // (2 + 1) = 4      !?!?!?
};

Main();`;

const TOPICS: [string, string][] = [
  ["https://en.wiktionary.org/wiki/stateless", "stateless"],
  [`${WIKI}Haskell_Curry`, "Haskell Curry - mathematician"],
  [`${WIKI}Lambda_calculus`, "Lambda Calculus"],
  [`${WIKI}Lazy_evaluation`, "Lazy Evaluation - can only be applied in deterministic systems"],
  [`${WIKI}List_comprehension`, "List Comprehension - can only be applied in deterministic systems"],
  [`${WIKI}Haskell_(programming_language)`, "Haskell Programming Language - one of the most functionally pure programming languages"],
  [`${WIKI}Causal_model`, "Causal Model - a decision tree of cause and effect"],
  ["https://careerfoundry.com/en/blog/ux-design/what-are-user-flows/", "User Flow Diagram - a user focused decision tree used by UX and product designers"],
];

export const Determinism = () => (
  <div className="df-doc">
    <h2 className="df-subtitle">(and their relevance in software)</h2>
    <img
      className="comp-banner det-banner"
      src="https://raw.githubusercontent.com/Macioa/ImmutableStuff/master/dice_small.png"
      alt="dice photo"
    />

    <h2>What is determinism?</h2>
    <p>
      The term "<BWiki page="Deterministic_system">deterministic</BWiki>" applies to any process that, when given the
      exact same conditions, yields the exact same result. The concept is very relevant in the following areas:
    </p>
    <ul className="det-list">
      <li>Mathematics/Physics</li>
      <li>Engineering</li>
      <li>Computer Science</li>
      <li>Philosophy</li>
      <li>Time travel science fiction (most importantly)</li>
    </ul>
    <p>
      When working in software, everything we do falls into this category. Even your AI chatbot, which could potentially
      respond with a different answer when asked the same question, is still classified as deterministic. If you were to
      use the exact same procedure, trained exactly the way, with exactly the same prompts, all in the exact same order
      and time, it would provide the same result. A deterministic process whose output changes based on the order of
      inputs can be called "<BWiki page="Noncommutative_property">non-commutative</BWiki>".
    </p>

    <h2>What is apparent determinism?</h2>
    <p>
      "<strong>Apparent determinism</strong>" is a relative term that applies to any process that, when given the exact
      same conditions, yields the exact same result <strong>within the bounds of reason</strong> from the perspective of
      one engaging with the system. The best example of this type of determinism would be in <strong>dice</strong>. Dice
      are generally used as random number generators, yet their behavior is driven solely by the deterministic laws of
      Newtonian physics. The apparent randomness is a result of what is commonly referred to as the "
      <BWiki page="Butterfly_effect">butterfly effect</BWiki>", in which a minor deviation propagates a much larger
      deviation. We presume the nature of this exchange is too complex for the person rolling the dice to understand and
      control. Therefore, dice can be classified as both "<BWiki page="Deterministic_system">deterministic</BWiki>" and "
      <strong>apparently non-deterministic</strong>".
    </p>
    <p className="det-callout">
      <strong>
        Not all software falls into the category of apparent-determinism. The manner in which we create our systems and
        the tools we use to do so determine whether our software will behave in a predictable manner.
      </strong>
    </p>
    <p>For brevity, the rest of this article will refer to this 'apparently determistic' behavior as 'determistic'.</p>

    <h2>Relevance in software</h2>
    <p>
      <strong>Systems that permit non-deterministic processes can lead to severe and unpredictable failures.</strong> Bugs
      produced in this manner are some of the hardest to trace. Dependable systems rely on a rational and transactional
      state exchange. Scalable systems rely on deterministic, stateless processes that can be distributed and replicated.
    </p>
    <StateFlow from="LAST_STATE" change="change(state)" to="NEW_STATE" />
    <p>
      <em>
        Is your software deterministic or is it a roll of the dice? How sure are you? Can you <strong>prove</strong> it?
      </em>
    </p>
    <p className="det-callout">
      HINT – This cannot be proven with unit tests. Unit tests can prove that a specific input will provide a specific
      output under specific circumstances, but unless you want to provide a unit test for every possible input in all
      possible conditions, a proof by "<BWiki page="Transitive_relation">transitive</BWiki>" properties is required. This type of proof can only
      be rationally applied to <strong>deterministic</strong> systems.
    </p>

    <h2>Example of non-deterministic code in JS</h2>
    <CodeBlock lang="js" code={JS_EXAMPLE} />
    <p className="df-caption">
      <em>
        In this example the combination of a "<BWiki page="Reference_(computer_science)">reference</BWiki>" and a "
        <BWiki page="Race_condition">race condition</BWiki>" create a function whose output is altered by an external
        fuction. While it's easy to spot this the offending function in this simple example, it can be very difficult to
        find in complex systems. Life is easier when we constrain these mechanisms at a systemic level
      </em>
    </p>
    <p>
      In <BWiki page="Functional_programming">Functional Programming</BWiki>, external or out-of-scope influences like
      this are referred to as "<BWiki page="Side_effect_(computer_science)">side effects</BWiki>". Most Object Oriented
      Programming languages and many <FP /> languages allow for non-deterministic processes, but <FP /> languages often
      include mechanisms to discourage or restrict these "<BWiki page="Side_effect_(computer_science)">side effects</BWiki>
      ". The degree to which they've done so can be called "<BWiki page="Pure_function">functional purity</BWiki>".
    </p>
    <p>
      In systems with high "<BWiki page="Pure_function">functional purity</BWiki>" we can use mathematical proofs to
      verify outcomes. This process is called "<BWiki page="Formal_verification">formal verification</BWiki>". This
      technique has been used by companies since the early 90's but has been fairly contained in usage due to the
      complexity, cost, and effort involved. This could change in the near future as we brace for the possibility of AI
      mastering this task.
    </p>
    <p>
      If you want to see an example of this, or, if you want to better understand the relationship between mathematics
      and your software, I highly recommend the interactive book series{" "}
      <Ext href="https://softwarefoundations.cis.upenn.edu/">
        <strong>Software Foundations</strong>
      </Ext>{" "}
      by{" "}
      <Ext href="https://www.cis.upenn.edu/~bcpierce/">
        <strong>Benjamin Pierce</strong>
      </Ext>
      . Download the{" "}
      <Ext href="https://rocq-prover.org/">
        <strong>proof-generating ROCQ IDE</strong>
      </Ext>{" "}
      and create an entire programming language from scratch, using guided mathematical proofs.
    </p>

    <h2>
      Determinism in <React_ /> / <Redux /> (front end)
    </h2>
    <p>
      <React_ /> and <Redux /> are implemented in JavaScript, a multi-paradigm language, so they are not purely
      functional by nature.
    </p>
    <p>
      In <React_ bold />, UI components are expressed as functions. They receive an input and render html using that
      input. <React_ /> functions re-execute when their inputs change, producing a new output; otherwise, the previous
      output is reused, ensuring consistent rendering behavior based on input. This creates a deterministic system for{" "}
      <em>rendering</em> data. To highlight these paradigms, React uses common functional terminology in it's tools, like{" "}
      <Ext href="https://www.w3schools.com/react/react_usememo.asp">memoization</Ext> and{" "}
      <Ext href="https://www.w3schools.com/react/react_useeffect.asp">effects</Ext>
    </p>
    <p>
      In <Redux bold />, application state is saved in a central store. Formal getter and setter functions are provided
      to interact with the store. These formal functions automatically sever references and protect the centralized
      state so that if you were to write the SideEffectFn shown above into your code, the side effect would not apply to
      the state tree. This functional pattern enforces immutability by design, ensures predictability, eliminates
      unintended side effects, and makes state transitions explicit, traceable, and testable.
    </p>
    <StateFlow from="LAST_STATE_RENDER" change="change(state)" to="NEW_STATE_RENDER" />
    <p>
      There are many powerful impacts that this has on our system. Using a browser extension, we can not only see the
      present state, view the history of state changes, or alter any aspect of the state. This makes tracing and
      debugging your front end easy and rational.
    </p>

    <h2>
      Determinism in <Elixir /> / <Phoenix /> (back end)
    </h2>
    <p>
      Billed as a <FP /> language, determinism is central to <Elixir bold />. <Elixir /> is designed around principles
      that naturally promote predictable behavior — <strong>immutability</strong>,{" "}
      <strong>referential transparency</strong>, and <strong>process isolation</strong>. While it remains highly
      accessible and practical for business applications, its{" "}
      <Ext href="https://elixirschool.com/en/lessons/intermediate/concurrency">concurrency model</Ext> avoids the typical
      pitfalls of shared state and race conditions. In <Elixir />, writing deterministic trees isn’t a best practice you
      have to enforce — it’s the default behavior, and breaking that determinism generally requires intentional effort.
    </p>
    <p>
      While <Elixir /> establishes determinism at the language level, <Phoenix /> extends that determinism into the
      structure of web applications. By treating each HTTP request as an isolated transaction and processing it through
      a predictable, linear Plug pipeline, <Phoenix /> ensures that state does not leak between requests and that
      behavior remains consistent under concurrent load. Controllers operate on immutable connection data, and side
      effects—such as rendering or redirection—are explicit, traceable outcomes of{" "}
      <Wiki page="Pure_function">pure functions</Wiki>. This strict separation of concerns, combined with enforced
      statelessness in routing and data handling, means that determinism is a structural guarantee, rather than an
      architectural goal.
    </p>

    <h2>Associated but undiscussed CS Topics</h2>
    <ul>
      {TOPICS.map(([href, label]) => (
        <li key={href}>
          <Ext href={href}>{label}</Ext>
        </li>
      ))}
    </ul>
  </div>
);
