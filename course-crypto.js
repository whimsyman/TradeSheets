// Each caption refers to the specified example in the interactive library.
export const modules = [
  {
    title: 'What you’re buying',
    lessons: [
      {
        title: 'Coins, tokens and networks',
        goal: 'Tell the asset you own apart from the network that records it.',
        steps: [
          {
            title: 'Start with the record',
            text: 'A blockchain is a shared record that many computers maintain. They group transactions into batches called blocks. A crypto asset is a digital item whose ownership the network tracks. All our practice uses imaginary money, so you can follow along with a pencil.'
          },
          {
            title: 'Find the network fee',
            text: 'Ethereum is a network. Its own coin, ether (ETH), pays for work on that network. A project can also create a token that runs on Ethereum. Moving that token may cost a small amount of ETH, called a gas fee, even though you’re sending a different asset.'
          }
        ],
        sheet: 'ethereum-gas', example: 0,
        caption: 'Each purple bar prices the same transfer in a different block. The network fee rose from $0.76 in B1 to $1.47 in B2.',
        takeaway: 'Write “Ethereum” under network and “ETH” under coin. Circle the one used to pay gas.',
        quiz: {
          question: 'Which item in this example is the network?',
          choices: ['Ether (ETH)', 'Ethereum', 'The project’s token'],
          answer: 1,
          why: 'Ethereum records transactions. Ether is its native coin, and other tokens can run on the same network.'
        }
      },
      {
        title: 'Who controls a wallet?',
        goal: 'Identify who can authorize a transfer and what an app can spend.',
        steps: [
          {
            title: 'Ask who holds the keys',
            text: 'A wallet uses a secret code called a private key to authorize transactions. Custody means responsibility for the keys. With self-custody you manage them, and losing access can mean losing your funds. With a custodian, you depend on a provider to safeguard the keys and honor withdrawals.'
          },
          {
            title: 'Read the permission',
            text: 'A token approval can let an app spend a particular token up to a set limit. That permission can outlast a single visit. A recovery phrase can restore a wallet, so never share it with anyone claiming to offer support.'
          }
        ],
        sheet: 'token-approvals', example: 0,
        caption: 'For app D, gold shows permission for 800 tokens. Red shows that all 300 tokens currently held are covered.',
        takeaway: 'On paper, compare a 50-token permission with a balance of 300. How much could that permission cover today?',
        quiz: {
          question: 'A support message asks for your recovery phrase. What should you do?',
          choices: ['Send only the first few words', 'Send it after checking the logo', 'Keep it private and end the exchange'],
          answer: 2,
          why: 'Someone who gets the recovery phrase may be able to take control of the wallet. A logo proves nothing.'
        }
      },
      {
        title: 'Read a price pair',
        goal: 'Turn a quote into a dollar amount and see how borrowing changes risk.',
        steps: [
          {
            title: 'Read left to right',
            text: 'An exchange is a place to trade assets. ETH/USD lists the asset first and its pricing currency second. At a sample price of $2,000 per ETH, a quarter of one ETH costs $500 before fees.'
          },
          {
            title: 'Spot and leverage',
            text: 'In a cash spot trade, you pay for the asset with available funds. Leverage increases the amount exposed to price changes. If $100 of your money controls $200 of crypto, that’s 2× leverage. A 5% fall costs $10, or 10% of your money, before costs.'
          }
        ],
        sheet: 'leverage-risk', example: 8,
        caption: 'The mint line tracks the asset. At the right edge, it has fallen about 11%, while the purple line for the 2× account has fallen about 22%.',
        takeaway: 'A paper trade is a simulation. Practice without borrowing. Crypto can lose all its value even without leverage.',
        quiz: {
          question: 'ETH/USD shows $2,000. What does 0.1 ETH cost before fees?',
          choices: ['$200', '$20', '$2,000'],
          answer: 0,
          why: 'The quote is for one ETH. Multiply $2,000 by 0.1 to price a tenth of one.'
        }
      }
    ]
  },
  {
    title: 'Reading a market',
    lessons: [
      {
        title: 'Read one candle',
        goal: 'Find the first, last, highest and lowest trade in one time window.',
        steps: [
          {
            title: 'Check the clock',
            text: 'Each candle summarizes a stretch of trading. On a five-minute chart, one candle covers five minutes. Its open is the first traded price and its close is the last. The newest candle can change until its time runs out.'
          },
          {
            title: 'Separate the body from the wicks',
            text: 'The thick body connects the open and close. Here green means the close was higher and red means it was lower. Thin lines called wicks reach to the highest and lowest trades in that window.'
          }
        ],
        sheet: 'candle-anatomy', example: 0,
        caption: 'The boxed green candle opened at $101.91 and closed at $103.61. Its top wick reached $104.79 before the interval ended.',
        takeaway: 'Draw a candle that opens at $10, reaches $12, dips to $8 and closes at $9. Color the body red.',
        quiz: {
          question: 'A candle reaches $12 but closes at $9. Where does the $12 trade appear?',
          choices: ['At the lower wick tip', 'At the close', 'At the high'],
          answer: 2,
          why: 'The high records the highest trade during the interval, even if the price later gives back the move.'
        }
      },
      {
        title: 'Look beyond the price tag',
        goal: 'Use the number of circulating tokens to compare two projects.',
        steps: [
          {
            title: 'Multiply price by supply',
            text: 'Circulating supply is the estimated number of units available to the market. Multiply it by the current price per unit to get the circulating market value, often called market cap. One million tokens at $2 each gives a $2 million market cap.'
          },
          {
            title: 'Compare two price tags',
            text: 'Another token trades at just $0.02 but has a billion units circulating. Its market cap is $20 million, ten times larger. A low unit price alone tells you very little about value or room to grow.'
          }
        ],
        sheet: 'market-cap', example: 0,
        caption: 'The final dot is $79.8 million. That comes from 105 million circulating tokens priced at $0.76 each.',
        takeaway: 'Try doubling the supply while halving the price. The market cap stays the same.',
        quiz: {
          question: 'A token trades at $0.50 with 8 million units circulating. What is its market cap?',
          choices: ['$16 million', '$4 million', '$8 million'],
          answer: 1,
          why: 'Eight million units multiplied by fifty cents per unit equals $4 million.'
        }
      },
      {
        title: 'Find buyers and sellers',
        goal: 'Read an order book to see how much could trade near a price.',
        steps: [
          {
            title: 'Start at the center',
            text: 'An order book lists waiting offers to buy and sell. A bid is a buyer’s price. An ask is a seller’s price. If the highest bid is $9.99 and the lowest ask is $10.01, the gap, called the spread, is $0.02.'
          },
          {
            title: 'Look for enough quantity',
            text: 'Depth shows how many units are available at nearby prices. A large sale may run out of buyers at the best bid and reach lower prices. Orders can also disappear, so the picture is a snapshot.'
          }
        ],
        sheet: 'liquidity-depth', example: 0,
        caption: 'Start at $10 and follow the green steps left. Buyers offer to take 86 tokens within eight cents of the middle price.',
        takeaway: 'If a paper sale is 96 tokens, mark the 10 tokens that would need buyers farther down the book.',
        quiz: {
          question: 'Which side of the book matters most for a sale right now?',
          choices: ['Waiting bids', 'Waiting asks', 'The last completed trade'],
          answer: 0,
          why: 'Selling immediately requires willing buyers. Their bids show the prices and quantities currently available.'
        }
      }
    ]
  },
  {
    title: 'What a trade costs',
    lessons: [
      {
        title: 'Choose speed or a price limit',
        goal: 'Explain why an order can fill at several prices or only partly fill.',
        steps: [
          {
            title: 'Follow a market buy',
            text: 'A fill is a completed part of an order. A market buy takes available asks, starting with the cheapest. If only 13 tokens are offered at $10, a buyer who wants 81 tokens needs more sellers. The next prices may be higher.'
          },
          {
            title: 'Set a ceiling instead',
            text: 'A buy limit caps the price you agree to pay per token before fees. A $10.02 limit accepts $10 and $10.02 but refuses $10.04. Some or all of the order might stay unfilled.'
          }
        ],
        sheet: 'walking-the-book', example: 0,
        caption: 'Red shows tokens for sale. Green shows the market buy taking 13 at $10, 59 at $10.02 and the last 9 at $10.04.',
        takeaway: 'Cover the bars above $10.02 and add the first two green bars. That limit would have filled 72 tokens immediately.',
        quiz: {
          question: 'The lowest ask is $10.04. What can a $10.02 buy limit fill immediately?',
          choices: ['All available units at $10.04', 'Nothing at the current asks', 'Half the order at $10.04'],
          answer: 1,
          why: 'Even the cheapest available sale is above the buyer’s ceiling. A seller would need to offer a lower price.'
        }
      },
      {
        title: 'Why a swap quote can change',
        goal: 'Separate the effect of your order from a change after the quote.',
        steps: [
          {
            title: 'Picture a shared pool',
            text: 'Some crypto apps swap tokens through a pool, a shared supply of two assets. A trade adds one asset and takes out the other. The change your own trade causes in the price is called price impact. A large trade in a small pool can move it sharply.'
          },
          {
            title: 'Watch the minimum',
            text: 'Slippage is the difference between a quote and the actual result. Other trades can change the pool while a swap is pending. With a 1,000-token quote and 1% allowed shortfall, the minimum is 990 tokens.'
          }
        ],
        sheet: 'swap-slippage', example: 8,
        caption: 'The dashed line marks 990 tokens. The fourth blue dot falls to about 983, so a swap with that minimum would fail at that moment.',
        takeaway: 'Sketch a 500-token quote with a 2% shortfall. Mark the minimum at 490. On Ethereum, a failed transaction can still cost gas.',
        quiz: {
          question: 'An order is so large that it changes the pool price while generating the quote. What is that effect?',
          choices: ['A gas fee', 'A change in supply issued', 'Price impact'],
          answer: 2,
          why: 'The order itself changes the balance of the pool. A later change from quoted to received quantity is slippage.'
        }
      },
      {
        title: 'Find the break-even price',
        goal: 'Count both trading fees before calling a sale profitable.',
        steps: [
          {
            title: 'Count the cost of buying',
            text: 'Imagine buying 100 tokens at $2 each. The purchase is $200. A 0.10% fee adds $0.20, so the total cost is $200.20. The price you paid per token is your entry price.'
          },
          {
            title: 'Check what comes back',
            text: 'Sell all 100 tokens at $2 with a 0.15% sale fee and you receive $199.70. That leaves a $0.50 loss despite the unchanged price. Break-even is the sell price where proceeds after fees exactly cover the original cost.'
          }
        ],
        sheet: 'exit-plan-breakeven', example: 0,
        caption: 'The blue dot marks the $2 entry. The gold dot marks break-even after fees, just above $2.005 per token.',
        takeaway: 'Use two columns on paper for money paid and money received. Include any separate network costs once.',
        quiz: {
          question: 'A trade returns $102 after selling fees. It cost $103 including buying fees. What was the result?',
          choices: ['A $1 loss', 'A $1 gain', 'Break-even'],
          answer: 0,
          why: 'Subtract the full $103 cost from the $102 received. Both figures already include trading fees.'
        }
      }
    ]
  },
  {
    title: 'Your first paper trade',
    lessons: [
      {
        title: 'Write a rule for entering',
        goal: 'Use completed candles to decide whether a pretend trade qualifies.',
        steps: [
          {
            title: 'Mark a level',
            text: 'Resistance is an area where earlier price rises stalled. A move above it is called a breakout. If price returns to that area, traders call it a retest. Sometimes buyers step in there and the old ceiling becomes support, a floor where declines pause.'
          },
          {
            title: 'Decide before looking ahead',
            text: 'Try this paper rule. The retest candle must close above the old ceiling. The very next candle must close above the retest candle’s high. If either test fails, record a pass. Meeting both conditions still leaves the outcome uncertain.'
          }
        ],
        sheet: 'entry-retest', example: 0,
        caption: 'The red retest candle closes above the $2.50 gold line. The green dot marks the next close at about $2.54, above the retest high.',
        takeaway: 'Hide the candles to the right of the dot. Explain the decision using only the information available there.',
        quiz: {
          question: 'The retest closes above resistance and reaches $5.20. The next candle touches $5.25 but closes at $5.15. Does the rule pass?',
          choices: ['Yes, the wick cleared $5.20', 'Yes, the retest alone was enough', 'No, the next close missed $5.20'],
          answer: 2,
          why: 'The second test uses the closing price. A momentary trade above the retest high is insufficient.'
        }
      },
      {
        title: 'Size a trade around a stop',
        goal: 'Estimate how many tokens fit a pretend loss budget.',
        steps: [
          {
            title: 'Define what would prove you wrong',
            text: 'For a bounce idea, a drop below the recent low might cancel the idea. A sell stop can trigger an exit attempt there. The actual sale may happen at a worse price, especially if buyers disappear.'
          },
          {
            title: 'Divide the budget',
            text: 'Suppose the planned entry is $0.52 above the stop. Add $0.03 per token for estimated costs. A $30 paper loss budget divided by $0.55 gives 54 whole tokens after rounding down. Check that the purchase also fits your available cash.'
          }
        ],
        sheet: 'position-sizing', example: 0,
        caption: 'The green row pairs $0.55 with 54 tokens. Longer bars show how many more tokens fit the same budget when the planned loss per token is smaller.',
        takeaway: 'Multiply 54 by $0.55 to check the planned loss of $29.70. Repeat with 55 tokens and notice the budget overrun.',
        quiz: {
          question: 'The planned loss is $0.40 per token including estimated costs. How many whole tokens fit a $10 loss budget?',
          choices: ['4 tokens', '25 tokens', '40 tokens'],
          answer: 1,
          why: '$10 divided by $0.40 gives 25 tokens. A worse exit price could still push the actual loss above $10.'
        }
      },
      {
        title: 'Run a trade both ways',
        goal: 'Finish one paper plan by comparing a target, a stop and a bad fill.',
        steps: [
          {
            title: 'Build the plan',
            text: 'Imagine a retest meets your rule. Write down a $25 entry, a $24.40 stop below the recent low and a $26.26 sell target near an earlier high. Add $0.05 total costs per token. A $6.50 loss budget allows ten tokens if you have enough cash.'
          },
          {
            title: 'Test three endings',
            text: 'Selling at the target gains $12.10 after costs. Selling at the stop loses $6.50. If the next buyer only offers $24.20, the loss grows to $8.50. A planned exit price cannot guarantee a buyer.'
          }
        ],
        sheet: 'risk-reward', example: 2,
        caption: 'The blue line marks the entry between the green target and red stop. The rising path shows one possible outcome before costs.',
        takeaway: 'Log the trigger, size, exit and result for each ending. Judge whether the rule was followed separately from whether it made money.',
        quiz: {
          question: 'Ten tokens bought at $25 sell at $24.20. Total costs are $0.05 per token. How much is lost?',
          choices: ['$8.50', '$8.00', '$6.50'],
          answer: 0,
          why: 'Each token loses $0.80 in price plus $0.05 in costs. Ten times $0.85 is $8.50.'
        }
      }
    ]
  }
]

export const exam = [
  {
    lesson: 2,
    question: 'An app has permission to spend up to 200 tokens. The wallet currently holds 80 of that token. How many are covered right now?',
    choices: ['200', '120', '80'],
    answer: 2,
    why: 'The permission is larger than the balance. It covers all 80 tokens present today.'
  },
  {
    lesson: 3,
    question: 'A trader uses $50 of their own money to control $150 of crypto. The asset falls 10%. What is the loss before costs?',
    choices: ['$15, or 30% of the $50', '$5, or 10% of the $50', '$10, or 20% of the $50'],
    answer: 0,
    why: 'The price change applies to the full $150 position. A $15 loss takes 30% of the trader’s $50.'
  },
  {
    lesson: 5,
    question: 'Token A costs $1 with 5 million units circulating. Token B costs $0.10 with 60 million circulating. Which has the larger market cap?',
    choices: ['Token A', 'Token B', 'They are equal'],
    answer: 1,
    why: 'A has a $5 million market cap. B has a $6 million market cap despite its lower unit price.'
  },
  {
    lesson: 7,
    question: 'A book offers 3 tokens at $8 and 7 at $8.10. A buy limit for 6 tokens caps the price at $8.05. How many can fill right now?',
    choices: ['6', '3', '0'],
    answer: 1,
    why: 'Only the three tokens at $8 meet the limit. The other offers are above the price ceiling.'
  },
  {
    lesson: 8,
    question: 'A swap quotes 500 tokens and allows a 1% shortfall. The available output drops to 493. What happens under that rule?',
    choices: ['It fails the 495 minimum', 'It fills because 493 exceeds 490', 'It automatically pays out 500'],
    answer: 0,
    why: 'One percent of 500 is five tokens. The minimum is 495, so an output of 493 falls short.'
  },
  {
    lesson: 12,
    question: 'A paper trade buys 20 tokens at $4, triggers a stop at $3.75 and sells at $3.60. Costs total $1 for the trade. What is the net loss?',
    choices: ['$6', '$8', '$9'],
    answer: 2,
    why: 'Use the $3.60 fill. The loss is $0.40 per token times 20, plus the $1 cost.'
  }
]

export const sources = [
  { name: 'Coinbase · Coins, tokens and networks', url: 'https://www.coinbase.com/developer-platform/discover/dev-foundations/networks-protocols-tokens-coins' },
  { name: 'Investor.gov · Crypto custody basics', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/crypto-asset-custody-basics-retail-investors-investor-bulletin-0' },
  { name: 'Kraken · Trading glossary', url: 'https://support.kraken.com/articles/115000364388-trading-glossary' },
  { name: 'Coinbase · Order types', url: 'https://help.coinbase.com/en/coinbase/trading-and-funding/advanced-trade/order-types' },
  { name: 'Uniswap · How swaps work', url: 'https://developers.uniswap.org/docs/get-started/concepts/traders/swaps' },
  { name: 'CME Group · Position sizing', url: 'https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size' }
]
