// Each illustration opens the same simulated case in the reference library.
// Exam review links use one-based lesson numbers across the whole course.
export const modules = [
  {
    title: 'Look past the hype',
    lessons: [
      {
        title: 'What moves a meme coin?',
        goal: 'Learn why a popular joke can become a risky trade.',
        steps: [
          {
            title: 'Meet Button',
            text: 'Imagine a funny picture of a lost button goes viral. Someone creates Button, a digital token people can buy and sell. That makes it a meme coin. Much of its price can depend on how many people still want to join the joke.'
          },
          {
            title: 'Count the voices',
            text: 'A few fans can post hundreds of times. In a pump and dump, promoters hype a token and then sell to newcomers. When buyers disappear, the entire purchase can lose its value.'
          }
        ],
        sheet: 'hype-check',
        example: 0,
        caption: 'The purple line counts posts. The green line counts different authors. At the last point, 31 authors wrote 279 posts.',
        takeaway: 'Divide 279 by 31. That’s nine posts per author on average. How many buyers can you actually identify from those posts?',
        quiz: {
          question: 'A token gets twice as many mentions from the same ten accounts. What doubled?',
          choices: ['The number of buyers', 'The number of posts', 'The money available to sellers'],
          answer: 1,
          why: 'The posts measure attention. The accounts may have bought nothing at all.'
        }
      },
      {
        title: 'What would one cent mean?',
        goal: 'Turn a tiny token price into a value you can compare.',
        steps: [
          {
            title: 'Count the tokens',
            text: 'Circulating supply is the number of tokens available in the market. Multiply it by the current price to get market capitalization, usually called market cap. If 300 billion Buttons circulate at $0.0001 each, the market cap is $30 million.'
          },
          {
            title: 'Check the claim',
            text: 'Someone says, “It only has to reach a penny.” At one cent each, those same tokens would be valued at $3 billion. That’s 100 times the original market cap. The calculation tells you how large the claim is, without predicting the odds.'
          }
        ],
        sheet: 'unit-price-bias',
        example: 0,
        caption: 'The bars show market cap in millions of dollars. Token A has the lowest unit price, yet its $30M bar is longer than Token C’s $20M bar.',
        takeaway: 'On paper, give 300 billion tokens a price of half a cent. The implied market cap is $1.5 billion.',
        quiz: {
          question: 'A token has 10 million units in circulation at $0.02 each. What is its market cap?',
          choices: ['$20,000', '$2 million', '$200,000'],
          answer: 2,
          why: 'Multiply 10,000,000 by $0.02. That gives a $200,000 valuation, with no promise that holders could cash out that amount.'
        }
      },
      {
        title: 'Who is really buying?',
        goal: 'See how the same tokens can make a quiet market look busy.',
        steps: [
          {
            title: 'Count both directions',
            text: 'A wallet lets someone manage tokens. Imagine one wallet buys 100 Buttons, then sells all 100. Its gross activity totals 200 tokens. Its net change, the amount bought minus the amount sold, is zero.'
          },
          {
            title: 'Question the pattern',
            text: 'Repeated trades under the same person’s control can create a false impression of demand. This is called wash trading. A trader could also close a genuine trade and end up with zero extra tokens, so one round trip proves little.'
          }
        ],
        sheet: 'wash-trading',
        example: 0,
        caption: 'Wallet A has the tallest blue bar and no visible green bar. It bought and sold 145,000 tokens each way. K means thousand.',
        takeaway: 'Compare A with C. C bought 66,000 and sold 19,000. Which wallet finished with more new tokens?',
        quiz: {
          question: 'A wallet buys 800 tokens and sells 750. How many extra tokens does it hold?',
          choices: ['50', '1,550', '750'],
          answer: 0,
          why: 'Subtract 750 from 800 to find the net change. Adding them measures gross activity.'
        }
      }
    ]
  },
  {
    title: 'Check who has control',
    lessons: [
      {
        title: 'Read the holder list',
        goal: 'Find out how much supply sits at a few addresses.',
        steps: [
          {
            title: 'Identify the right token',
            text: 'A copycat can reuse a name and logo. Check the network and full token address against independent, trusted sources. A blockchain explorer is a public record viewer where you can look up that address and see which accounts hold the token.'
          },
          {
            title: 'Ask who owns the balance',
            text: 'A large holder could move the price by selling. But an exchange address may hold tokens for many customers, and one person may control several addresses. Label known accounts before guessing how much power one person has.'
          }
        ],
        sheet: 'holder-concentration',
        example: 0,
        caption: 'The three colored slices add up to 46% of the supply across ten addresses. The green slice alone represents 24%.',
        takeaway: 'Write down what you know about the largest address and what you still need to verify about its owner.',
        quiz: {
          question: 'An address holds 24% of all tokens. Which conclusion does that support?',
          choices: ['One person owns exactly 24%', 'The address holds almost a quarter', 'A sale is about to happen'],
          answer: 1,
          why: 'The balance is visible. The owner, customers behind the address and future plans may be unknown.'
        }
      },
      {
        title: 'Can the rules change?',
        goal: 'Recognize two permissions that can affect a holder.',
        steps: [
          {
            title: 'Who can create more?',
            text: 'Tokens run under software rules. On Solana, for example, mint authority is permission to create additional units. If you hold 10 of 100 tokens, your share is 10%. If someone creates 100 more and you receive none, your share falls to 5%.'
          },
          {
            title: 'Who can freeze transfers?',
            text: 'Freeze authority can prevent an account from moving a particular token. Its balance can still appear on screen. These powers are separate, so check each one and who controls it. The names and rules vary across networks.'
          }
        ],
        sheet: 'freeze-authority',
        example: 0,
        caption: 'The red bar shows 30,000 frozen tokens in account A. Only the four green balances, totaling 65,000 tokens, are unfrozen.',
        takeaway: 'On a pretend token profile, list “can create more” and “can freeze” separately. Mark missing information as unknown.',
        quiz: {
          question: 'A project permanently removes mint authority. What still needs checking?',
          choices: ['Whether a freeze authority remains', 'Whether all existing tokens disappeared', 'Whether every holder now has equal shares'],
          answer: 0,
          why: 'Removing the power to issue more tokens leaves the separate freeze permission unresolved.'
        }
      },
      {
        title: 'Where did my tokens go?',
        goal: 'Calculate the cost of buying and selling at an unchanged price.',
        steps: [
          {
            title: 'Subtract the buy fee',
            text: 'Some tokens deduct fees on transfers. Traders sometimes call these buy or sell taxes. Here the token’s own rules take 2% of a 1,000-token purchase. That removes 20 tokens and leaves 980 in the wallet.'
          },
          {
            title: 'Apply the sell fee next',
            text: 'An 8% sell fee now applies to 980. It takes another 78.4 tokens, leaving 901.6 for the swap. Even with a flat price, 9.84% of the original amount is gone before any trading or network charges.'
          }
        ],
        sheet: 'transfer-fees',
        example: 0,
        caption: 'Read from the blue starting amount to the yellow wallet balance, then to the red amount that reaches the market for sale.',
        takeaway: 'Try two 10% fees on 100 tokens. The sequence is 100, then 90, then 81.',
        quiz: {
          question: 'After a buy fee, 400 tokens remain. A 5% sell fee applies. How many reach the market?',
          choices: ['395', '400', '380'],
          answer: 2,
          why: 'Five percent of the remaining 400 is 20 tokens. Subtract those 20 to get 380.'
        }
      }
    ]
  },
  {
    title: 'Test the exit',
    lessons: [
      {
        title: 'Can the pool handle the sale?',
        goal: 'Estimate why selling a bigger amount can mean a lower price per token.',
        steps: [
          {
            title: 'Picture two reserves',
            text: 'A trading pool holds two assets that people can swap. Selling Button adds Buttons to the pool and takes the other asset out. In this example, the pool offers progressively less per Button as the sale grows.'
          },
          {
            title: 'Check the whole amount',
            text: 'The price change caused by your own trade is called price impact. At five cents each, 5,000 tokens look worth $250. In the illustrated pool, selling them together returns about $238.10 before fees. A one-token quote misses that difference.'
          }
        ],
        sheet: 'price-impact',
        example: 0,
        caption: 'Move right as the sale grows. The rising red line measures the discount from the initial price, reaching 4.76% at 5,000 tokens.',
        takeaway: 'Subtract $238.10 from $250. Record the $11.90 difference as a separate cost in your paper example.',
        quiz: {
          question: 'Which estimate best represents a planned sale of 2,000 tokens?',
          choices: ['A quote for the full 2,000 tokens', 'The last one-token price times 2,000', 'The total market cap divided by 2,000'],
          answer: 0,
          why: 'A full-size quote can include the effect of the order itself. Conditions can still change before a sale completes.'
        }
      },
      {
        title: 'What if liquidity disappears?',
        goal: 'See how a stable-looking price can hide a worsening exit.',
        steps: [
          {
            title: 'Look at the reserves',
            text: 'Liquidity describes how easily you can trade without moving the price much. If a provider removes 92% of both assets from this pool, their ratio stays the same. The displayed price can look unchanged while the reserves shrink.'
          },
          {
            title: 'Run the sale again',
            text: 'A holding valued at $500 could fetch $487.80 before the withdrawal. Afterward, the same sale returns only $380.95 before fees. When insiders deliberately drain liquidity and abandon a token, people call it a rug pull. A withdrawal alone cannot prove intent.'
          }
        ],
        sheet: 'rug-pull-risk',
        example: 0,
        caption: 'The red step marks cash reserves falling from $20,000 to $1,600. The low horizontal line shows how little remains.',
        takeaway: 'Write two figures beside the same $500 holding. How much less would the second sale bring in?',
        quiz: {
          question: 'Both reserves shrink by the same percentage. What can happen to a fixed-size sale?',
          choices: ['Its proceeds must stay the same', 'Its price impact can grow', 'Its fee must fall to zero'],
          answer: 1,
          why: 'The same sale now takes up a larger share of the smaller pool. The initial price can look steady even as proceeds fall.'
        }
      },
      {
        title: 'Can anyone actually sell?',
        goal: 'Spot a reason to reject a trade before looking for an entry.',
        steps: [
          {
            title: 'Check both sides',
            text: 'A honeypot is a scam token that lets people buy but blocks or severely penalizes sales. Look for completed sales by different holders, especially recent sales near the size of the example trade. One early sale gives little reassurance about current conditions.'
          },
          {
            title: 'Treat failures seriously',
            text: 'Repeated failures can also reflect technical problems or low liquidity. Whatever the cause, a paper plan that depends on selling cannot work without a usable exit. Repeated attempts can incur extra network fees.'
          }
        ],
        sheet: 'unsellable-tokens',
        example: 0,
        caption: 'Green bars show completed buys. Red bars show completed sales. After hour one, all 108 recorded sale attempts failed.',
        takeaway: 'On paper, mark the first hour with buys but no completed sales. You can do this exercise without a wallet.',
        quiz: {
          question: 'Sales worked yesterday. Today, all 35 recorded attempts failed. What can you conclude?',
          choices: ['The project definitely committed fraud', 'Yesterday’s sales prove the exit works', 'A usable exit today is unconfirmed'],
          answer: 2,
          why: 'The cause is uncertain. The recent failures are enough to reject an example that depends on selling.'
        }
      }
    ]
  },
  {
    title: 'Make a paper decision',
    lessons: [
      {
        title: 'Write a buy condition',
        goal: 'Set a rule before seeing how the next few minutes unfold.',
        steps: [
          {
            title: 'Mark the ceiling',
            text: 'Assume the token checks passed. Each candle summarizes five minutes of prices. The body runs from the opening price to the closing price. Green means it closed higher, red means lower. The thin tips show the highest and lowest trades.'
          },
          {
            title: 'Decide when to cancel',
            text: 'Price has stalled twice near $2.50. Traders call this ceiling resistance. For this paper test, require two closes above $2.50 before recording a possible buy. If the second close falls back below the line, cancel the idea.'
          }
        ],
        sheet: 'entry-false-break',
        example: 0,
        caption: 'The highlighted green candle closes above the dashed line. The next red candle closes below it at the red dot. The rule fails.',
        takeaway: 'Cover the last few candles and say your rule aloud. Reveal one candle at a time and record the first decision you can make.',
        quiz: {
          question: 'Two closes above $2.50 are required. The first is $2.53 and the next is $2.48. What does the rule say?',
          choices: ['Record a buy at $2.53', 'Cancel this attempt', 'Lower the ceiling to $2.47'],
          answer: 1,
          why: 'Only one candle closed above the level. Changing the rule afterward would defeat the exercise.'
        }
      },
      {
        title: 'Plan both sell points',
        goal: 'Compare a profit target with a stop that might fill late.',
        steps: [
          {
            title: 'Choose the levels first',
            text: 'Imagine a paper buy at $25. Buyers previously stepped in near $24.20, a floor called support. This plan puts a stop at $24, below that floor, and a profit target at $27 near an earlier high. The planned loss is $1 per token versus $2 of potential gain before costs.'
          },
          {
            title: 'Allow for a worse exit',
            text: 'Where available, a stop-market order triggers a sale at available prices. A stop-limit order sets a lowest acceptable sell price and may go unfilled. Either can leave losses above the plan.'
          }
        ],
        sheet: 'exit-plan-gap-risk',
        example: 0,
        caption: 'The red bars show 195 tokens sold across three buyer prices, all below $24. The average sale price was about $23.49.',
        takeaway: 'For ten tokens, compare a $24 exit with a $23 exit. The loss grows from $10 to $20 before fees.',
        quiz: {
          question: 'Five tokens cost $25 each. A $24 stop triggers, but the sale averages $23. What is the loss before fees?',
          choices: ['$5', '$15', '$10'],
          answer: 2,
          why: 'The actual sale lost $2 per token. Five times $2 is $10.'
        }
      },
      {
        title: 'Would you take this trade?',
        goal: 'Use the evidence to make one final paper decision about Button.',
        steps: [
          {
            title: 'Write the plan',
            text: 'The chart meets your buy rule. Imagine a $150 purchase, a target of $180 and a planned exit at $135 if support fails. Your paper budget allows a $15 loss. Before counting the possible $30 gain, check what selling the whole amount would bring.'
          },
          {
            title: 'Make the call',
            text: 'At the final check, that sale would bring just $61. Against a $150 purchase, that leaves an $89 shortfall before fees. The exit fails the budget test, so this paper trade is a pass even though mentions are rising.'
          }
        ],
        sheet: 'entry-social-hype',
        example: 0,
        caption: 'Both lines start at the same height to compare changes. Purple posts rise from 18 to 53 while the green sale quote falls from $150 to $61.',
        takeaway: 'Write a one-line journal entry with your decision, the evidence and what you would need to check again. A pass counts as a completed exercise.',
        quiz: {
          question: 'Which observation rules out this $150 paper purchase under the $15 loss budget?',
          choices: ['A full exit is quoted at $61', 'Mentions reached 53', 'The chart met the buy rule'],
          answer: 0,
          why: 'The estimated $89 shortfall already exceeds the $15 budget. A chart pattern cannot repair a weak exit.'
        }
      }
    ]
  }
]

export const exam = [
  {
    lesson: 2,
    question: 'A new token has 2 billion units circulating. What market cap would a price of $0.01 imply?',
    choices: ['$2 million', '$20 million', '$200 million'],
    answer: 1,
    why: 'Two billion times one cent equals $20 million. That figure describes the implied valuation.'
  },
  {
    lesson: 4,
    question: 'Two explorer listings have the same name and logo but different token addresses. What resolves the identity question?',
    choices: ['The largest number of holders', 'The most recent social post', 'The network and full address verified independently'],
    answer: 2,
    why: 'Names and logos can be copied. Matching the network and full token address helps identify the intended asset.'
  },
  {
    lesson: 6,
    question: 'A 500-token purchase loses 10% on the way in, then 10% of the remainder on the way out. How many tokens reach the pool?',
    choices: ['405', '400', '450'],
    answer: 0,
    why: 'The first fee leaves 450 tokens. The second fee removes 45, leaving 405.'
  },
  {
    lesson: 8,
    question: 'A project’s headline price is steady, but most pool reserves have disappeared. Which comparison matters for a planned exit?',
    choices: ['The latest follower count versus yesterday’s', 'The same full-size sale quote before and after', 'The token name versus its logo'],
    answer: 1,
    why: 'A full-size quote reveals how much the smaller pool could now pay for that amount.'
  },
  {
    lesson: 11,
    question: 'A sell stop-limit triggers at $8 with a $7.80 limit. Buyers offer at most $7.50. What can happen?',
    choices: ['The sale can remain unfilled', 'The sale must complete at $8', 'The order automatically accepts $7.50'],
    answer: 0,
    why: 'The limit requires $7.80 or better. No current buyer meets that price.'
  },
  {
    lesson: 12,
    question: 'The chart meets an entry rule. A $100 position has a $5 loss budget and a full-size exit quote of $88. What does the paper plan say?',
    choices: ['Record a buy because the chart passed', 'Count the maximum loss as $5', 'Pass because the estimated loss is $12'],
    answer: 2,
    why: 'The current exit quote leaves a $12 shortfall before fees. The loss budget does not guarantee an execution price.'
  }
]

export const sources = [
  {name:'Investor.gov · Crypto scams and meme coin promotions',url:'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/crypto-scams'},
  {name:'Coinbase · Understanding market cap',url:'https://www.coinbase.com/learn/crypto-basics/what-is-market-cap'},
  {name:'Chainalysis · Wash trading and pump-and-dump schemes',url:'https://www.chainalysis.com/blog/crypto-market-manipulation-wash-trading-pump-and-dump-2025/'},
  {name:'Solana · Token permissions',url:'https://solana.com/docs/tokens/basics/set-authority'},
  {name:'Uniswap · Recognizing unsellable tokens',url:'https://support.uniswap.org/hc/en-us/articles/17523088290573-Unsellable-token-scams'},
  {name:'Coinbase · Stop-limit orders and execution risk',url:'https://help.coinbase.com/en/coinbase/trading-and-funding/advanced-trade/order-types'}
]
