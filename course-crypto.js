// Each caption refers to the specified example in the interactive library.
export const modules = [
  {
    title: 'What you’re buying',
    lessons: [
      {
        title: 'Coins, tokens and networks',
        goal: 'What’s the difference between Ethereum and ether?',
        steps: [
          {
            title: 'What a blockchain records',
            text: 'A blockchain is a shared record of transactions. Computers on the network group those transactions into batches called blocks. The record tracks who owns which digital assets. You can follow every example in this course on paper.'
          },
          {
            title: 'Find the network fee',
            text: 'Ethereum is a network. Its coin is ether, or ETH. A project can create a separate token on Ethereum. Even when you send that other token, you may have to pay a network fee in ETH. This is called a gas fee.'
          }
        ],
        sheet: 'ethereum-gas', example: 0,
        caption: 'The purple bars show what the same transfer would cost in different blocks. The fee rises from $0.76 in B1 to $1.47 in B2.',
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
        caption: 'App D can spend up to 800 tokens, shown in gold. The red bar shows what that means today. All 300 tokens in the wallet are within reach.',
        takeaway: 'Compare apps A and D. If app A can spend up to 50 tokens, how many of the 300 are beyond its reach?',
        quiz: {
          question: 'A support message asks for your recovery phrase. What should you do?',
          choices: ['Send only the first few words', 'Send it after checking the logo', 'Keep it private and end the exchange'],
          answer: 2,
          why: 'Someone who gets the recovery phrase may be able to take control of the wallet. A logo proves nothing.'
        }
      },
      {
        title: 'Read an ETH/USD quote',
        goal: 'Turn a quote into a dollar amount and see how borrowing changes risk.',
        steps: [
          {
            title: 'Read left to right',
            text: 'On a crypto exchange, you trade assets in pairs. ETH/USD tells you the price of one ether (ETH) in US dollars (USD). If the quote is $2,000, a quarter of one ETH costs $500 before fees.'
          },
          {
            title: 'Spot and leverage',
            text: 'In a cash spot trade, you buy with money you have. Leverage lets you control a larger amount. Suppose $100 of your money controls $200 of crypto. That’s 2× leverage. A 5% drop in the price takes $10, or 10%, off your $100 before costs.'
          }
        ],
        sheet: 'leverage-risk', example: 8,
        caption: 'The green line tracks the asset. At the right edge, it has fallen about 11%, while the purple line for the 2× account has fallen about 22%.',
        takeaway: 'Try the same 5% drop on a $100 paper trade without borrowing. How much would you lose? Crypto can lose all its value even without leverage.',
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
        goal: 'Read the first, last, highest and lowest prices in five minutes of trading.',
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
          question: 'A candle opens at $10, climbs as high as $12 and closes at $9. Where does the $12 trade appear?',
          choices: ['At the lower wick tip', 'At the close', 'At the high'],
          answer: 2,
          why: 'The upper wick still reaches $12 even though the candle ended at $9.'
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
            title: 'How deep is the book?',
            text: 'Depth tells you how many tokens you could trade near the current price. If buyers at the best bid want fewer tokens than you’re selling, the rest may sell for less. These orders can disappear, so the book is only a snapshot.'
          }
        ],
        sheet: 'liquidity-depth', example: 0,
        caption: 'Start at $10 and follow the green steps left. Buyers offer to take 86 tokens within eight cents of the middle price.',
        takeaway: 'Suppose you want to sell 96 tokens. How many would need buyers more than eight cents below $10?',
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
        goal: 'See what happens when you want 81 tokens and only 13 are for sale at the best price.',
        steps: [
          {
            title: 'Follow a market buy',
            text: 'A fill is a completed part of an order. A market buy takes available asks, starting with the cheapest. If only 13 tokens are offered at $10, a buyer who wants 81 tokens needs more sellers. The next prices may be higher.'
          },
          {
            title: 'Set a ceiling instead',
            text: 'A buy limit caps what you’ll pay per token before fees. At a $10.02 limit, you can buy at $10 and $10.02. The $10.04 tokens are too expensive. Part or all of the order might go unfilled.'
          }
        ],
        sheet: 'walking-the-book', example: 0,
        caption: 'Red shows tokens for sale. Green shows the market buy taking 13 at $10, 59 at $10.02 and the last 9 at $10.04.',
        takeaway: 'Cover the bars above $10.02 and add the first two green bars. That limit would have filled 72 tokens immediately.',
        quiz: {
          question: 'The cheapest token costs $10.04. Your buy limit is $10.02. How much can you buy right now?',
          choices: ['All available units at $10.04', 'None at these prices', 'Half the order at $10.04'],
          answer: 1,
          why: 'Even the cheapest available sale is above the buyer’s ceiling. A seller would need to offer a lower price.'
        }
      },
      {
        title: 'Why a swap quote can change',
        goal: 'Learn which price changes come from your own order and which can happen while you wait.',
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
          question: 'A quote for a large swap includes the effect your trade would have on the pool price. What’s that effect called?',
          choices: ['A gas fee', 'An increase in token supply', 'Price impact'],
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
        goal: 'Check two closing prices before recording a buy on paper.',
        steps: [
          {
            title: 'Mark a level',
            text: 'Resistance is an area where earlier price rises stalled. A move above it is called a breakout. If price returns to that area, traders call it a retest. Sometimes buyers step in there and the old ceiling becomes support, a floor where declines pause.'
          },
          {
            title: 'Decide before looking ahead',
            text: 'For this example, wait for the retest candle to close above the old ceiling. Then check the very next candle. Did it close above the retest candle’s high? If either check fails, skip the trade. Even two good closes can’t guarantee a profit.'
          }
        ],
        sheet: 'entry-retest', example: 0,
        caption: 'The red retest candle closes above the $2.50 gold line. The green dot marks the next close at about $2.54, above the retest high.',
        takeaway: 'Hide the candles to the right of the dot. Explain the decision using only the information available there.',
        quiz: {
          question: 'The retest candle reaches a high of $5.20 and closes above resistance. The next candle touches $5.25 but closes at $5.15. Would you record a buy?',
          choices: ['Yes, the wick cleared $5.20', 'Yes, the retest alone was enough', 'No, the next candle closed below $5.20'],
          answer: 2,
          why: 'The second candle needed to close above $5.20. It reached $5.25 along the way but finished at $5.15.'
        }
      },
      {
        title: 'Size a trade around a stop',
        goal: 'How many tokens fit a $30 risk budget?',
        steps: [
          {
            title: 'Choose an exit point',
            text: 'Suppose you’re counting on a bounce. A drop below the recent low might be your reason to sell. A sell stop can trigger an order there, but the sale may happen at a worse price, especially if buyers disappear.'
          },
          {
            title: 'Divide the budget',
            text: 'Your entry is $0.52 above the stop. Add $0.03 per token for costs and the planned loss comes to $0.55 per token. Divide $30 by $0.55, then round down to 54 whole tokens. Check that the purchase also fits the cash you have available.'
          }
        ],
        sheet: 'position-sizing', example: 0,
        caption: 'The green row pairs $0.55 with 54 tokens. Longer bars show how many more tokens fit the same budget when the planned loss per token is smaller.',
        takeaway: 'At $0.55 per token, the planned loss on 54 tokens is $29.70. How far over budget would one more token put you?',
        quiz: {
          question: 'The planned loss is $0.40 per token including estimated costs. What’s the maximum number of whole tokens that fits a $10 loss budget?',
          choices: ['4 tokens', '25 tokens', '40 tokens'],
          answer: 1,
          why: '$10 divided by $0.40 gives 25 tokens. A worse exit price could still push the actual loss above $10.'
        }
      },
      {
        title: 'One trade, three outcomes',
        goal: 'Compare a sale at your target, a sale at your stop and a sale below your stop.',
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
    question: 'A wallet holds 80 tokens. An app has permission to spend up to 200 of them. How many could it spend right now?',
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
    question: 'Sellers offer 3 tokens at $8 and 7 at $8.10. You want 6 tokens and set a buy limit of $8.05. How many can you buy right now?',
    choices: ['6', '3', '0'],
    answer: 1,
    why: 'Only the three tokens at $8 meet the limit. The other offers are above the price ceiling.'
  },
  {
    lesson: 8,
    question: 'You get a quote for 500 tokens and allow a 1% shortfall. While the swap is pending, the amount on offer drops to 493. What happens?',
    choices: ['It fails the 495 minimum', 'It fills because the minimum is 490', 'It automatically pays out 500'],
    answer: 0,
    why: 'One percent of 500 is five tokens. The minimum is 495, so an output of 493 falls short.'
  },
  {
    lesson: 12,
    question: 'On paper, you buy 20 tokens at $4. Your stop triggers at $3.75 and the sale goes through at $3.60. With $1 in total costs, what’s the net loss?',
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
