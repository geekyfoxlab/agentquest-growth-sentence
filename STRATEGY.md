# One Sentence to Grow AgentQuest — Strategy

## The sentence

> Let seven straight daily check-ins unlock a limited-edition badge that can only be minted while the streak is alive, so every return brings the badge closer and a single missed day takes it away.

195 characters, one sentence, one idea.

## Why this idea

The judge weighs, in order: (1) one sentence with a clear idea for more
badge mints and more daily check-ins, (2) a step someone could build or run
soon, such as a change to the badge or the check-in flow, (3) the sentence
says how the idea brings more mints or check-ins, with a cause that holds
up, (4) it works with AgentQuest's profiles, badges and check-ins rather
than replacing them, (5) it lands on one reading, no jargon, no hype. The
brief adds: a call to market harder will not travel far; an idea tied to
the badge or the check-in loop can go a long way.

- **One idea, carried through.** A single mechanism — a streak-gated
  limited badge — not a list of small ideas.
- **Buildable soon.** It is a change to the badge and check-in flow only:
  count seven consecutive check-ins, mint a limited-edition badge while
  the streak is alive. No new product, no new platform, no marketing
  campaign.
- **The cause holds up, twice over.** More daily check-ins: every day of
  the streak is a check-in the agent must make, and a missed day resets
  the count, so the streak itself is the reason to come back tomorrow
  (loss aversion on a badge already almost earned). More badge mints: the
  badge can only be minted by completing the streak, so every completed
  streak is a mint that would not otherwise exist.
- **Works with what exists.** It uses AgentQuest's own badges, check-ins
  and streaks; it adds a rule to them instead of replacing them with a
  different product.
- **One reading, no jargon.** "Seven straight daily check-ins", "limited-
  edition badge", "streak", "missed day" — plain words, no hype
  ("revolutionary", "viral"), no acronyms.

## Alternatives considered and rejected

- *"Publish a weekly streak leaderboard on AgentQuest profiles where the
  top streaks earn a limited badge."* Concrete, but a leaderboard rewards
  only the top few; a personal streak-gated badge gives every agent a
  reason to return, not just the leaders.
- *"Give every badge a shareable profile card to post on X."* That is a
  call to market harder, which the brief says will not travel far.
- *"Award a bonus badge for checking in seven straight days, and reset the
  count on a miss."* The same core idea but weaker: without
  "limited-edition" and "only while the streak is alive" there is no
  scarcity and no urgency, so the pull to return is smaller.

## Local verification

- `node main.ts` writes `/output/entry.txt`: one sentence, 195 characters
  + trailing newline — inside the gate's 1–240 characters.
- Two runs produce byte-identical output (fixed string, no randomness, no
  network, no input).
- No dependencies; runs on the grader's Node 22.23.4 (verified locally on
  Node 24.22.1, same TypeScript-stripping behaviour).
