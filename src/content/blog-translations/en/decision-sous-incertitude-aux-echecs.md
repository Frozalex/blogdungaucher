---
enSlug: "decision-sous-incertitude-aux-echecs"
title: "Making decisions under uncertainty in chess"
excerpt: "Four candidate moves, time to calculate two of them, and no guarantee that your opponent will play the strongest reply. How do you choose? Work through two examples that separate what the position allows, what you expect and what result you need."
seoTitle: "Decision-making under uncertainty in chess: Bayes and expected utility"
seoDescription: "Compare two tournament plans, update a belief about opening preparation and decide when another minute of calculation is worth spending."
heroImageAlt: "Paths lead away from a stone threshold and disappear into the mist."
tags: ["decision-making", "expected utility", "Bayes", "bounded rationality", "chess calculation"]
---

Suppose you have four candidate moves. You cannot calculate each one to the end in the time available. Your evaluation is approximate, and your opponent may find a different reply from the best one you have identified. How do you choose which move to play?

## Perfect information and an incomplete analysis

In game theory, chess is a game of perfect information. Both players can see the position and know what moves have been played. Knowing the moves gives you access to the same board as your opponent. You still have to work out what the position is worth, and you still have to guess which reply they have in mind.

In their chapter on adversarial search, Stuart Russell and Peter Norvig distinguish searching all the way to the end of a game from stopping the search earlier and using a rule of thumb to evaluate the resulting positions. Your uncertainty about what comes next is compatible with a game whose rules contain no element of chance.

The EXPTIME result concerns a family of generalised chess games. It does not prove that any given position on an ordinary eight-by-eight board is beyond solution. The distinction matters when asking [why chess is so hard to solve](/en/blog/chess-mathematical-problem-and-ai/).

## What goes into an expected score?

To calculate expected utility, you need to specify what each outcome is worth to you and how likely you think it is. Write the value of outcome *s* as *U(s)* and the probability of that outcome after action *a* as $p(s\mid a)$. The expected utility of that action is

$$E[U(a)]=\sum_s p(s\mid a)U(s).$$

Use the same objective throughout the calculation. If a win is worth one and a loss zero, and those are the only possible outcomes, a hypothetical 60% chance of winning gives an expected score of 0.6. If your model also allows for a draw, include its probability and decide what a draw is worth.

The calculation takes probabilities as inputs. You have to say which ones come from data and which are assumptions. An engine evaluation in centipawns is measured on a different scale. Before using it to estimate your winning chances, you need a way to connect that scale to results. Before using it to choose between results, you also need to know what those results mean for you.

## Minimax and practical chances

Minimax assumes that your opponent chooses the best continuation available to them in the tree you have examined. Given the values at the ends of the branches, it tells you what result you can guarantee against that reply. That leaves open the question of which move a particular opponent is likely to play.

You could instead assign probabilities to the opponent’s replies and use those to estimate a practical score. The estimate would then depend on how well those probabilities fit the players, time control and positions in question. Calling a move “solid” tells you little about what it guarantees against best play. Sometimes a sacrifice is the only move that holds up against the strongest defence.

## How to update a belief with Bayes’ rule

Let *H* be a hypothesis and *D* an observation. Provided the observation has a non-zero probability, Bayes’ rule gives

$$P(H\mid D)=\frac{P(D\mid H)P(H)}{P(D)}.$$

The prior, *P(H)*, is the probability you assign to the hypothesis before making the observation. The likelihood, $P(D\mid H)$, tells you how likely that observation would be if the hypothesis were true. You need to specify both. There is no free choice of a percentage weight for intuition and another for calculation.

You can use the rule to model an opponent’s behaviour once you specify what you are trying to infer and what you can observe. A grandmaster’s experience alone would hardly establish that every grandmaster performs this calculation. A [Bayesian model of blunder risk](/en/blog/bayesian-networks-predict-blunders/) shows what it takes to make such assumptions explicit.

## What your preferences can change

Kahneman and Tversky’s 1979 paper on decisions under risk examines how people value gains and losses relative to a reference point. In chess, that gives you a question to ask. When losing a pawn bothers you, are you comparing your position with the one you expected to reach? The same question applies to a tournament result that feels disappointing.

Their experiments did not measure the psychological cost of losing a pawn or establish a universal two-to-one ratio for chess. A player who turns down a draw might need a win to qualify. The refusal alone provides too little evidence to attribute it to loss aversion.

## Making a decision on the clock

Time spent on this move comes out of the time available for later ones. Every player faces that constraint. A universal allowance of one, five or twenty minutes for a difficult decision does not follow from it.

The value of an extra minute can change sharply during a line. One more look may uncover a refutation that overturns your whole assessment. Keeping your options open can also be valuable, although a waiting move may cost the tempo you needed.

Try a short routine. Identify the opponent’s threat, name a few candidate moves, look for the reply that could refute your preferred move, then check your remaining time. Adjust the number of candidates and the time you spend on each to the time control you are actually playing.

## Three kinds of uncertainty

Sometimes you are unsure about **the value of the position**. Your calculation stops before you can tell whether an attack works. Sometimes you are unsure about **the opponent’s likely reply**. Several legal moves look plausible. You can also be unsure about **your objective**. Should you secure a draw or play for the win you need to qualify? More calculation on the board will only take you so far with those last two questions.

The first problem primarily calls for search and evaluation. The second calls for a model of behaviour, with data and assumptions to support it. For the third you need to decide how much each result is worth in this tournament. Keeping the questions separate helps you notice when a probability estimate is standing in for a line you have yet to check.

[Russell and Norvig’s chapter](https://aima.cs.berkeley.edu/4th-ed/pdfs/newchap06.pdf) formalises decisions against another player through adversarial search. A guarantee obtained from an evaluated tree answers one question. The frequency with which you could beat a human opponent answers another. Knowing which number you want clarifies what is missing from your analysis.

## Two plans with different expected scores

Consider a **hypothetical tournament example**. Plan A gives you a 40% chance of winning, a 40% chance of drawing and a 20% chance of losing. With one point for a win and half a point for a draw, your expected score is $0.4+0.4/2=0.6$. Suppose Plan B gives you a 55% chance of winning, a 5% chance of drawing and a 40% chance of losing. Its expected score is $0.55+0.05/2=0.575$.

If your objective is to maximise the average number of points you score, choose A. If qualification requires a win, choose B under these assumptions. Its 55% chance of winning beats A’s 40%. The numbers are invented to show what happens when the objective changes. They are not estimates from an actual position.

Now test how much the choice depends on your assumptions. Perhaps you gave B such a high winning chance because you thought your opponent would be poorly prepared. How much lower could that chance be before you would change plans? Reporting a score to three decimal places adds no precision to the original estimate. Working through several plausible sets of assumptions can tell you more than reporting one apparently exact value.

## A Bayesian calculation you can check

Take a **hypothetical example** from opening preparation. Let *H* mean that your opponent has prepared this variation. Before the game you give that possibility a 30% chance. You then observe *D*: in a particular position your opponent replies immediately. Suppose that $P(D\mid H)=0.8$ and $P(D\mid\neg H)=0.2$. In other words, you expect an immediate reply four times as often from someone who has prepared the variation.

The overall probability of an immediate reply is $0.8\times0.3+0.2\times0.7=0.38$. Once you see the reply, your updated probability that the variation was prepared is

$$P(H\mid D)=\frac{0.8\times0.3}{0.38}\approx0.632.$$

The observation has moved your estimate from 30% to about 63%. The likelihoods of 0.8 and 0.2 remain assumptions. A player can respond immediately because the move is forced or because they acted on impulse. Change the likelihoods and the answer changes too. The formula cannot supply evidence for the numbers you enter.

The example shows how an observation can give you a reason to revise a belief while leaving room for doubt. You can use it to examine your thinking after a game without calculating percentages at the board or reading significance into every glance from your opponent.

## Is one more check worth the time?

Another minute may uncover a refutation. It may also take you through a line you already understand. Before you start again, name the question that is still open. Is there an in-between check? Which piece should recapture? Can you hold the resulting ending? A specific question makes it easier to tell when you have done enough.

**Imagine two candidates** that look equally promising. You can play without understanding every continuation, but you should first check whether either candidate hangs a piece on the spot. That difference in what is at stake tells you where the time belongs. In a forced endgame the same quick check might settle very little.

After the game, look separately at the decision and its outcome. A reasonable gamble under your assumptions can fail. An unsound gamble can succeed after an opponent’s mistake. If you want to improve your next decision, revisit the assumptions you could reasonably make at the time.

Reconstruct what you knew before you played. Did you misjudge the position at the end of a line? Did you miss a reply altogether? Or did you make a reasonable choice and get an unfavourable result? Those are three different lessons you can take from the same zero on the scoresheet.

### How much time can simplifying buy you?

Imagine having a minute left to finish the game. In one line, keeping your king safe depends on finding a precise in-between check. In the other, you reach a rook ending whose plan you already understand, but you have given up your extra pawn. First compare the two positions as if both players had all the time they wanted. Then add a second column for the difficult decisions you still expect to have to make yourself. A short line on the analysis sheet can leave you with a long series of difficult choices.

Write down what would make you change your mind. With a thirty-second increment per move, would you still be in such a hurry to simplify? If your opponent knew the rook ending inside out, would you still consider it easy to play? Those details change the problem even though the legal moves and material in the two variations stay the same. When you annotate the game, record the time control and the particular obstacle you faced. A reader can then examine the choice on the same terms that you did.

## Sources

- Stuart Russell and Peter Norvig, *Adversarial Search*, textbook chapter. [Read the authors’ chapter](https://aima.cs.berkeley.edu/4th-ed/pdfs/newchap06.pdf).
- Daniel Kahneman and Amos Tversky (1979), *Prospect Theory: An Analysis of Decision under Risk*, *Econometrica*, 47(2), 263–292. [Read the original paper](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Behavioral_Decision_Theory/Kahneman_Tversky_1979_Prospect_theory.pdf).
