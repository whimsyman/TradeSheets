// Each caption describes a specific reproducible illustration from library.js.
export const modules = [
  {
    title: 'Read a stock chart',
    lessons: [
      {
        title: 'What makes a day trade?',
        goal: 'Follow one pretend stock purchase from the first share bought to the last share sold.',
        steps: [
          {
            title: 'Start and finish today',
            text: 'A share is a small piece of a company. Imagine buying ten shares of a US stock one morning and selling all ten that afternoon. Opening and closing that position on the same trading day makes it a day trade.'
          },
          {
            title: 'Count the gain or loss',
            text: 'Paper trading means recording pretend trades without risking money. At a $20 purchase price and a $20.30 sale price, ten shares gain $3 before costs. A sale at $19.70 loses $3. Real day trading can cause large losses, especially with borrowed money.'
          }
        ],
        sheet: 'opening-range-breakout', example: 0,
        caption: 'Read from left to right. Each mark covers one minute, and the blue shading covers the first ten minutes of the same trading day.',
        takeaway: 'Write two imaginary trades. Circle the one you finish today and underline the one you hold overnight.',
        quiz: {
          question: 'Which example is a day trade?',
          choices: ['Buy Monday and sell Tuesday', 'Buy at 10 a.m. and sell at noon that day', 'Buy today and hold through the weekend'],
          answer: 1,
          why: 'The purchase and sale both happen during the same trading day. The size of the gain or loss makes no difference.'
        }
      },
      {
        title: 'Read one candle',
        goal: 'Find four prices in a single mark on a chart.',
        steps: [
          {
            title: 'Read the solid body',
            text: 'A candlestick, or candle, summarizes a block of time. The first trade sets the open and the last trade sets the close. Here a green body runs from the open at the bottom to the higher close at the top. Red reverses that order.'
          },
          {
            title: 'Follow the thin lines',
            text: 'The thin lines are wicks. Their outer tips show the highest and lowest prices reached. A stock can touch $105 during a minute and finish at $103, leaving a wick above the body.'
          }
        ],
        sheet: 'candle-anatomy', example: 0,
        caption: 'Inside the blue outline, the green body goes from $101.91 to $103.61. Its upper wick reaches $104.79.',
        takeaway: 'Sketch a red candle with a $21 open, a $20 close, a $22 high and a $19 low.',
        quiz: {
          question: 'A green candle opens at $30, reaches $32 and closes at $31. Where does its solid body end at the top?',
          choices: ['$32', '$30', '$31'],
          answer: 2,
          why: 'The top of this green body is the close at $31. The upper wick continues to the $32 high.'
        }
      },
      {
        title: 'Measure activity with volume',
        goal: 'Tell a busy minute from a quiet one by reading the bars below the candles.',
        steps: [
          {
            title: 'Count the shares',
            text: 'Volume counts how many shares changed hands during a period. A bar representing 1,000 shares could come from one large trade or many small trades. Each exchange of shares has both a buyer and a seller.'
          },
          {
            title: 'Compare equal periods',
            text: 'Suppose the last twenty one-minute bars averaged 500 shares each. A new minute with 1,500 shares has three times that average volume. This tells you the stock was unusually active. The next candle can still move either way.'
          }
        ],
        sheet: 'breakout-volume', example: 0,
        caption: 'Trace straight down from the white circle. The tall green bar represents 6,049 shares, about 4.5 times the previous twenty-bar average.',
        takeaway: 'Cover the price candles and spot the busiest minute. Uncover them to see which way price moved during that minute.',
        quiz: {
          question: 'A stock trades 800 shares in a minute after averaging 400 per minute. What can you conclude?',
          choices: ['Volume doubled for that minute', 'The price doubled', 'Twice as many people bought as sold'],
          answer: 0,
          why: '800 divided by 400 equals two. Volume measures shares traded and cannot tell you how many different people took part.'
        }
      }
    ]
  },
  {
    title: 'Spot a setup or pass',
    lessons: [
      {
        title: 'Find the floor and ceiling',
        goal: 'Use repeated turns to mark two price areas worth watching.',
        steps: [
          {
            title: 'Look for repeated bounces',
            text: 'Imagine a stock falls to $30.05, recovers, then bounces again at $29.97. The area near $30 is possible support. That means buying has repeatedly been strong enough there to interrupt a decline.'
          },
          {
            title: 'Find where rallies stall',
            text: 'If several rises stall around $32, that area is possible resistance. The space between support and resistance is a trading range. Mark both areas as narrow bands because the turning prices differ slightly. Either boundary can break.'
          }
        ],
        sheet: 'support-resistance', example: 0,
        caption: 'The lower green circles mark repeated turns near $97.68. The upper red circles mark stalls near $99.70.',
        takeaway: 'Cover the right half of the chart, draw both bands, then reveal the later candles to test your marks.',
        quiz: {
          question: 'Price repeatedly falls to about $40 and bounces. What would you label that area?',
          choices: ['Resistance', 'Possible support', 'Average volume'],
          answer: 1,
          why: 'Repeated bounces suggest support near $40. A future decline could still go through it.'
        }
      },
      {
        title: 'Watch a breakout return',
        goal: 'Recognize a breakout and the second test that sometimes follows it.',
        steps: [
          {
            title: 'Mark the old ceiling first',
            text: 'A breakout happens when price moves outside an established range. For this paper exercise, draw the ceiling at $50 before looking ahead. Count an upward break only when a completed candle closes above it.'
          },
          {
            title: 'Watch the return trip',
            text: 'If price rises to $51 and then comes back to $50, that return is a retest. A bounce can suggest the old ceiling is acting as support. A close below the old ceiling weakens that idea. Sometimes price never returns for a test.'
          }
        ],
        sheet: 'breakout-retest', example: 0,
        caption: 'Follow the last two gold circles. Price closes at $100.23 above the purple band, then returns to the $99.11 boundary three candles later.',
        takeaway: 'Draw a $50 line. Sketch a close above it and a return to it, then draw two possible endings.',
        quiz: {
          question: 'A stock closes above its $50 ceiling and later comes back to $50. Which part is the retest?',
          choices: ['The return to $50', 'The first close above $50', 'The original ceiling before the break'],
          answer: 0,
          why: 'The retest is the return to the level after the break. What happens next helps you judge whether that level holds.'
        }
      },
      {
        title: 'Know when to pass',
        goal: 'Set a reason to cancel a paper trade before you know the outcome.',
        steps: [
          {
            title: 'Write an if-then rule',
            text: 'A setup is a set of conditions you want to see. Suppose your idea needs a break above $40, a return to that level and a bounce. Your rule could be “If a candle closes back below $40 before the bounce, I skip this trade.”'
          },
          {
            title: 'Check the close',
            text: 'Price climbs to $41, then a candle finishes at $39.80. The breakout has failed your test. Even if the stock later recovers, you can record that the original idea failed and judge any new setup separately.'
          }
        ],
        sheet: 'failed-breakout', example: 3,
        caption: 'The high gold circle sits above the $100.87 purple line. The next circle marks a $99.96 close back below it.',
        takeaway: 'Cover the candles after the last circle and write why you would pass using only the information already visible.',
        quiz: {
          question: 'Your rule cancels a setup on a close below $40. Which candle cancels it?',
          choices: ['Low $39.70, close $40.10', 'Low $40.00, close $40.00', 'Low $39.70, close $39.95'],
          answer: 2,
          why: 'Only the $39.95 close is below $40. A brief dip or a close exactly on the boundary does not meet this rule.'
        }
      }
    ]
  },
  {
    title: 'Understand orders and prices',
    lessons: [
      {
        title: 'See the cost of the spread',
        goal: 'Explain how an immediate purchase and sale can lose money even when quotes stay still.',
        steps: [
          {
            title: 'Read both quotes',
            text: 'The best bid is the highest displayed price a buyer offers. The best ask is the lowest displayed price a seller accepts. The gap between them is the spread. With a $20.18 bid and $20.23 ask, the spread is five cents.'
          },
          {
            title: 'Try a round trip',
            text: 'Suppose enough shares are available at those prices. Buying ten at the ask costs $202.30. Selling all ten immediately at the unchanged bid brings back $201.80. That leaves a 50-cent loss before any extra fees.'
          }
        ],
        sheet: 'quoted-spread', example: 0,
        caption: 'The upper red line tracks the ask and the lower green line tracks the bid. The last two dots sit five cents apart.',
        takeaway: 'Use the same quotes for 100 paper shares. Multiply the spread by the share count to check the cost.',
        quiz: {
          question: 'The bid is $15.00 and the ask is $15.04. What does the spread cost on an immediate round trip of 20 shares at those quotes?',
          choices: ['$0.04', '$0.80', '$1.60'],
          answer: 1,
          why: 'A four-cent difference on each of twenty shares costs 80 cents in total before other fees.'
        }
      },
      {
        title: 'Market or limit?',
        goal: 'Understand the trade-off between getting shares quickly and controlling the purchase price.',
        steps: [
          {
            title: 'Follow a market order',
            text: 'An order tells a broker what to buy or sell. A fill is the part that actually trades. A market buy takes available offers, starting with the best price. A big order can fill at several prices as cheaper shares run out.'
          },
          {
            title: 'Try a price ceiling',
            text: 'A buy limit of $20.03 allows purchases at $20.03 or less. In this snapshot, only 108 shares fit that limit. A request for 196 shares would leave 88 unfilled. The rest might fill later or never fill.'
          }
        ],
        sheet: 'market-vs-limit', example: 0,
        caption: 'Add the first two green rows, 32 and 76. The red portions show extra shares a market buy would take above the $20.03 limit.',
        takeaway: 'On paper, lower the limit to $20.00 and count how many shares this snapshot offers at that price.',
        quiz: {
          question: 'You set a $12 buy limit. The lowest available offer is $12.10. What happens at that moment?',
          choices: ['The order buys at $12.10', 'The seller must accept $12', 'The order cannot fill at that offer'],
          answer: 2,
          why: 'A $12 buy limit rules out higher prices. There may be no purchase if sellers never offer $12 or less.'
        }
      },
      {
        title: 'What a stop can miss',
        goal: 'Identify what happens when price drops past an intended exit.',
        steps: [
          {
            title: 'Separate the trigger and the fill',
            text: 'A sell stop, often called a stop-loss, turns into a market sell when triggered. Imagine a $22.50 stop. A sudden drop takes the next trade to $22.20, and the best available buyer offers $22.16. The sale could happen 34 cents below the stop.'
          },
          {
            title: 'Add a limit',
            text: 'A sell stop-limit turns into a limit order instead. With a $22.25 limit, it cannot sell at $22.16. The shares could remain unsold as the price falls further. Brokers can use different trigger rules.'
          }
        ],
        sheet: 'stop-vs-stop-limit', example: 1,
        caption: 'The dashed drop crosses the upper gold trigger and the lower red limit. The white circle marks the next bid below both.',
        takeaway: 'Draw a trigger, a lower limit and a bid below both. Label which order can still sell at that bid.',
        quiz: {
          question: 'A sell stop-limit has triggered with a $19.80 limit. The best bid falls to $19.60. What risk remains?',
          choices: ['The shares may remain unsold', 'The order must sell at $19.60', 'The broker owes the difference'],
          answer: 0,
          why: 'The limit blocks sales below $19.80. If no buyer offers that much, the holder remains exposed to further declines.'
        }
      }
    ]
  },
  {
    title: 'Plan and review a paper trade',
    lessons: [
      {
        title: 'Choose a share count',
        goal: 'Turn a pretend loss budget into a whole number of shares.',
        steps: [
          {
            title: 'Estimate the loss per share',
            text: 'First pick the point where the trade idea would fail. Suppose the planned exit sits $0.52 below the purchase price. Add $0.03 per share for estimated trading costs. That gives $0.55 of planned risk per share.'
          },
          {
            title: 'Divide and round down',
            text: 'With a $30 paper loss budget, $30 divided by $0.55 gives about 54.55 shares. Round down to 54 whole shares for $29.70 of modeled risk. Check you have enough pretend cash to buy them. A worse exit can still exceed the budget.'
          }
        ],
        sheet: 'position-sizing', example: 0,
        caption: 'The middle green bar pairs $0.55 with 54 shares. The bars get shorter as risk per share increases.',
        takeaway: 'Try 55 shares at $0.55 risk each. Compare the $30.25 result with the original $30 budget.',
        quiz: {
          question: 'A paper budget is $10. The planned loss including costs is $0.60 per share. How many whole shares fit?',
          choices: ['17 shares', '16 shares', '10 shares'],
          answer: 1,
          why: 'Sixteen shares give $9.60 of planned risk. Seventeen would give $10.20, above budget.'
        }
      },
      {
        title: 'Write a complete trade plan',
        goal: 'Combine an entry condition, two possible exits and a time limit in one example.',
        steps: [
          {
            title: 'Decide what must happen',
            text: 'Imagine a stock retests $24.50 support and closes back above $24.95. Only then, assume a paper purchase of ten shares at $25. Place the example stop below support at $24.40. At that exit, the loss would be $6 before costs.'
          },
          {
            title: 'Plan the other exits',
            text: 'A target is a price where you plan to take a gain. At $26.26 the gain would be $12.60, or 2.1 times the planned loss. Traders call that 2.1R. This comparison says nothing about the odds. If neither exit happens, record a sale before the session ends.'
          }
        ],
        sheet: 'risk-reward', example: 2,
        caption: 'The green area above the $25 entry is 2.1 times as tall as the red area below it. The rising line shows just one possible path.',
        takeaway: 'Write the plan again with a $1 total fee. Work out the new gain and loss at the same prices.',
        quiz: {
          question: 'A simulated purchase is $25 per share with a $24.40 stop. What is one planned unit of risk, or 1R, per share before costs?',
          choices: ['$1.26', '$25.00', '$0.60'],
          answer: 2,
          why: 'Subtract the stop price from the entry. The $1.26 distance to the target is the possible gain per share.'
        }
      },
      {
        title: 'Keep a simple trade journal',
        goal: 'Review whether you followed your plan and what the trade actually cost.',
        steps: [
          {
            title: 'Record the decision',
            text: 'Before a paper trade, write down the time, what would trigger a buy, the share count, the stop and the planned exit. Afterward, add the simulated purchase and sale prices, costs and whether you followed your rule. Include trades you skipped and why.'
          },
          {
            title: 'Check the result after costs',
            text: 'Gross means before costs. Net means after costs. If the ten-share example earned $12.60 gross and fees totaled $1, the net gain was $11.60. A winning result can still come from ignoring a rule, so review the decision separately.'
          }
        ],
        sheet: 'trading-costs', example: 0,
        caption: 'After twenty paper trades the green line ends at $36 gross. The purple line ends at $16 net because each completed trade cost $1.',
        takeaway: 'Make one journal entry for the $25 example. Add a second entry where the buy condition never happens.',
        quiz: {
          question: 'Five paper trades earn $8 in total before costs. Each completed trade costs $1. What is the net result?',
          choices: ['A $3 gain', 'A $7 gain', 'A $13 gain'],
          answer: 0,
          why: 'Subtract all five dollars of costs from the eight-dollar gross gain. The journal should show $3 net.'
        }
      }
    ]
  }
]

export const exam = [
  {
    lesson: 2,
    question: 'A candle opens at $45, reaches $46, dips to $43 and closes at $44. What does it look like here?',
    choices: ['Green body from $44 to $45', 'Red body from $43 to $46', 'Red body between $44 and $45, with wicks to $43 and $46'],
    answer: 2,
    why: 'The close is below the open, so the body is red. Its ends show $44 and $45. The wicks reach the extremes.'
  },
  {
    lesson: 6,
    question: 'A busy candle breaks above $70. Your paper rule cancels the trade if the retest closes below $70. It closes at $69.85. What fits the rule?',
    choices: ['Pass and record the failed test', 'Buy because volume was high', 'Move the boundary to $69.80'],
    answer: 0,
    why: 'The retest closed below the level you marked in advance. Heavy activity does not change that condition.'
  },
  {
    lesson: 8,
    question: 'The only offers are 30 shares at $18 and 50 at $18.10. How many of a 60-share buy limit at $18.05 could fill immediately?',
    choices: ['60', '30', '50'],
    answer: 1,
    why: 'Only the $18 offer meets the purchase limit. The remaining 30 shares need a new offer within the limit.'
  },
  {
    lesson: 9,
    question: 'A $31 sell stop triggers, then all ten shares sell at $30.70. How far below the planned sale proceeds is the result before fees?',
    choices: ['$3.00', '$0.30', '$0.00'],
    answer: 0,
    why: 'The fill was 30 cents below the trigger for each share. Multiply by ten for a $3 difference.'
  },
  {
    lesson: 10,
    question: 'A paper buy at $16 has a planned exit at $15.55 and $0.05 of costs per share. How many shares fit a $12 risk budget with ample cash?',
    choices: ['26', '27', '24'],
    answer: 2,
    why: 'The $0.45 price difference plus $0.05 costs gives $0.50 per share. Twelve dollars divided by $0.50 gives 24 shares.'
  },
  {
    lesson: 12,
    question: 'You buy 15 paper shares at $32 and sell at $32.40 that afternoon. Total fees are $1.50. Which journal entry is accurate?',
    choices: ['Gross $6, net $7.50', 'Gross $6, net $4.50', 'Gross $0.40, net −$1.10'],
    answer: 1,
    why: 'The 40-cent gain applies to each of 15 shares. Subtract $1.50 from the $6 total to find the $4.50 net gain.'
  }
]

export const sources = [
  { name: 'FINRA · Frequent intraday trading and risk', url: 'https://www.finra.org/investors/insights/frequent-intraday-trading' },
  { name: 'Charles Schwab · Reading stock charts', url: 'https://www.schwab.com/learn/story/how-to-read-stock-charts-and-trading-patterns' },
  { name: 'Charles Schwab · Trading volume', url: 'https://www.schwab.com/learn/story/trading-volume-as-market-indicator' },
  { name: 'Investor.gov · Market and limit orders', url: 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders' },
  { name: 'Investor.gov · Stop and stop-limit orders', url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15' },
  { name: 'CME Group · Position size', url: 'https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size' }
]
