// Each illustration opens the same simulated case in the reference library.
// Exam review links use one-based lesson numbers across the whole course.
export const modules = [
  {
    title: 'Look past the hype',
    lessons: [
      {
        title: 'What moves a meme coin?',
        goal: 'Can 279 posts tell you how many people bought a coin?',
        steps: [
          {
            title: 'Meet Button',
            text: 'Suppose a photo of a lost button becomes a running joke online. Someone turns the joke into a token called Button. It’s a meme coin, and its price can depend heavily on how many people still want in on the joke.'
          },
          {
            title: 'Count the voices',
            text: 'A handful of fans can write hundreds of posts. In a pump and dump, promoters hype a token and then sell to newcomers. If buyers disappear, the people left holding the token can lose everything they spent.'
          }
        ],
        sheet: 'hype-check',
        example: 0,
        caption: 'The purple line counts posts. The green line counts different authors. At the last point, 31 authors wrote 279 posts.',
        takeaway: 'Divide 279 by 31. That’s nine posts per author on average. How many buyers can you actually identify from those posts?',
        quiz: {
          question: 'The same ten accounts publish twice as many posts about Button as yesterday. What doubled?',
          choices: ['The number of buyers', 'The number of posts', 'The money available to sellers'],
          answer: 1,
          why: 'The posts measure attention. The accounts may have bought nothing at all.'
        }
      },
      {
        title: 'What would one cent mean?',
        goal: 'Work out what “just a penny” would mean for all 300 billion Buttons.',
        steps: [
          {
            title: 'Count the tokens',
            text: 'Circulating supply is the number of tokens available in the market. Multiply it by the current price to get market capitalization, usually called market cap. If 300 billion Buttons circulate at $0.0001 each, the market cap is $30 million.'
          },
          {
            title: 'Check the claim',
            text: 'Someone says, “It only has to reach a penny.” At one cent each, those 300 billion Buttons would be worth $3 billion on paper. That’s 100 times the original market cap. The math can’t tell you how likely that is.'
          }
        ],
        sheet: 'unit-price-bias',
        example: 0,
        caption: 'Token A costs the least per token. Yet its market cap is $30 million, compared with $20 million for token C. Each bar shows millions of dollars.',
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
            text: 'A wallet lets someone manage tokens. Say one wallet buys 100 Buttons, then sells all 100. Add the two trades and you get 200 tokens of gross activity. Subtract sales from purchases and you get a net change of zero.'
          },
          {
            title: 'Question the pattern',
            text: 'Repeated trades under the same person’s control can create a false impression of demand. This is called wash trading. A trader could also close a genuine trade and end up with zero extra tokens, so one round trip proves little.'
          }
        ],
        sheet: 'wash-trading',
        example: 0,
        caption: 'Wallet A bought 145,000 tokens and sold all 145,000. That’s why it has the tallest blue bar and no visible green bar. K means thousand.',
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
        goal: 'Check how much of the supply the ten largest addresses hold.',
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
          why: 'You can see the balance. You may have no way to tell how many people share that address or whether they plan to sell.'
        }
      },
      {
        title: 'Can the rules change?',
        goal: 'Who can create more tokens, and who can stop you moving yours?',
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
        takeaway: 'Make two columns, “Can create more” and “Can freeze transfers.” Write down who has each power. Mark anything you can’t verify as unknown.',
        quiz: {
          question: 'A project permanently removes mint authority. What still needs checking?',
          choices: ['Whether anyone can still freeze transfers', 'Whether all existing tokens disappeared', 'Whether every holder now has equal shares'],
          answer: 0,
          why: 'Creating tokens and freezing transfers are separate powers. Check who, if anyone, still has the second one.'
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
        goal: 'See why 5,000 tokens priced at five cents each might bring in less than $250.',
        steps: [
          {
            title: 'Picture two reserves',
            text: 'A trading pool holds two assets that people can swap. When you sell Buttons, your tokens go into the pool and you receive some of the other asset. In this pool, the more Buttons you sell at once, the less you get per Button.'
          },
          {
            title: 'Check the whole amount',
            text: 'The price change caused by your own trade is called price impact. At five cents each, 5,000 tokens look worth $250. In the illustrated pool, selling them together returns about $238.10 before fees. A one-token quote misses that difference.'
          }
        ],
        sheet: 'price-impact',
        example: 0,
        caption: 'Move right as the sale grows. The rising red line measures the discount from the initial price, reaching 4.76% at 5,000 tokens.',
        takeaway: 'Subtract $238.10 from $250. The $11.90 difference is already reflected in the sale quote. Count it only once.',
        quiz: {
          question: 'Which estimate best represents a planned sale of 2,000 tokens?',
          choices: ['A quote for the full 2,000 tokens', 'The last one-token price times 2,000', 'The total market cap divided by 2,000'],
          answer: 0,
          why: 'A full-size quote can include the effect of the order itself. Conditions can still change before a sale completes.'
        }
      },
      {
        title: 'What if liquidity disappears?',
        goal: 'How can a sale bring in less money when the displayed price hasn’t moved?',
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
        goal: 'Check whether other holders have been able to sell recently.',
        steps: [
          {
            title: 'Check both sides',
            text: 'A honeypot is a scam token that lets people buy but blocks or severely penalizes sales. Look for completed sales by different holders, especially recent sales near the size of the example trade. One early sale gives little reassurance about current conditions.'
          },
          {
            title: 'Treat failures seriously',
            text: 'Sales can also fail because of technical problems or low liquidity. Until you know you could sell, the exit in your plan is uncertain. Repeated attempts can cost extra network fees.'
          }
        ],
        sheet: 'unsellable-tokens',
        example: 0,
        caption: 'Green bars show completed buys. Red bars show completed sales. After hour one, all 108 recorded sale attempts failed.',
        takeaway: 'On paper, mark the first hour with buys but no completed sales. You can do this exercise without a wallet.',
        quiz: {
          question: 'Sales worked yesterday. Today, all 35 recorded attempts failed. What can you conclude?',
          choices: ['The project definitely committed fraud', 'Yesterday’s sales prove the exit works', 'We can’t confirm that sellers can get out today'],
          answer: 2,
          why: 'You don’t know why the sales failed. You do know the plan depends on selling, and today’s evidence gives you a reason to pass.'
        }
      }
    ]
  },
  {
    title: 'Plan a trade on paper',
    lessons: [
      {
        title: 'Set a rule for buying',
        goal: 'Set a rule before seeing how the next few minutes unfold.',
        steps: [
          {
            title: 'Mark the ceiling',
            text: 'Assume the token checks passed. Each candle summarizes five minutes of prices. The body runs from the opening price to the closing price. Green means it closed higher, red means lower. The thin tips show the highest and lowest trades.'
          },
          {
            title: 'Decide when to cancel',
            text: 'The price has stalled twice near $2.50. Traders call this ceiling resistance. For this paper trade, wait for two consecutive closes above $2.50. If the second candle closes at or below $2.50, skip the trade.'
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
        goal: 'Compare a sale at your profit target with a sale below your stop.',
        steps: [
          {
            title: 'Choose the levels first',
            text: 'On paper, you buy at $25. Buyers stepped in earlier near $24.20, a floor called support. Put the stop for this example just below that floor at $24 and the profit target near an earlier high at $27. That’s a planned $1 loss or a possible $2 gain per token before costs.'
          },
          {
            title: 'Allow for a worse exit',
            text: 'Where stop-market orders are available, hitting the stop sends an order to sell at the prices buyers offer. A stop-limit order sets the lowest price you’ll accept. It may never fill. In either case, you could lose more than you planned.'
          }
        ],
        sheet: 'exit-plan-gap-risk',
        example: 0,
        caption: 'The red bars show 195 tokens sold at three different prices, all below $24. The average sale price was about $23.49.',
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
        goal: 'Button meets your buy rule. What would you get if you had to sell it all?',
        steps: [
          {
            title: 'Write the plan',
            text: 'You’re considering $150 worth of Button. The plan is to sell for $180 if the price rises, or $135 if support fails. Your loss budget is $15. Before counting the possible $30 gain, check a quote for selling the whole amount.'
          },
          {
            title: 'Make the call',
            text: 'The latest quote is just $61. Buying for $150 and selling for $61 would cost you $89 before fees. That’s well over the $15 budget, so you’d skip this trade even as more posts about Button appear.'
          }
        ],
        sheet: 'entry-social-hype',
        example: 0,
        caption: 'Both lines start at the same height so you can compare how they change. Posts rise from 18 to 53 in purple. The sale quote falls from $150 to $61 in green.',
        takeaway: 'Write one sentence in your journal explaining why you passed. Include the number that made up your mind and what you’d check next time.',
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
    question: 'Two tokens in a blockchain explorer share a name and logo but have different addresses. How can you tell which is the one you’re looking for?',
    choices: ['Pick the one with more holders', 'Trust the most recent social post', 'Verify the network and full address independently'],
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
    question: 'The displayed price hasn’t changed, but most of the pool’s reserves are gone. Which comparison helps you estimate what you could sell for?',
    choices: ['Follower counts before and after', 'Quotes for selling the same amount before and after', 'The token’s highest and lowest prices last year'],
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
    question: 'Your buy rule checks out on the chart. You’d pay $100, but a quote for selling it all comes to $88. Your loss budget is $5. What do you decide?',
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
