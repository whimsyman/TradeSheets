// All examples are synthetic. Each template defines relationships between prices,
// not the probability or expected magnitude of any real market move.
const base = 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/'
const candleSources = {
  intro: ['Introduction to Candlesticks', 'introduction-to-candlesticks'],
  bull: ['Bullish Reversals', 'candlestick-bullish-reversal-patterns'],
  bear: ['Bearish Reversals', 'candlestick-bearish-reversal-patterns'],
  dict: ['Candlestick Pattern Dictionary', 'candlestick-pattern-dictionary'],
  support: ['Candlesticks and Support', 'candlesticks-and-support'],
  resistance: ['Candlesticks and Resistance', 'candlesticks-and-resistance'],
}
const all = ['Day Trading', 'Crypto', 'Meme Coins']
const session = ['Day Trading']
const liquid = ['Day Trading', 'Crypto']
const bullish = 'Bullish', bearish = 'Bearish', neutral = 'Neutral'
export const sheets = []

function candle(title, bias, kind, summary, read, check, trap, ref = 'dict', markets = all) {
  const [name, page] = candleSources[ref] || candleSources.dict
  let source = base + 'candlestick-charts/' + page
  let sourceName = 'StockCharts · ' + name
  if (ref === 'schwab') {
    source = 'https://www.schwab.com/learn/story/ways-traders-spot-rallys-potential-end'
    sourceName = 'Charles Schwab · Spotting a Rally’s Potential End'
  }
  if (ref === 'cme') {
    source = 'https://www.cmegroup.com/education/courses/trading-and-analysis/technical-analysis'
    sourceName = 'CME Group · Technical Analysis'
  }
  const id = title.toLowerCase().replaceAll(' ', '-')
  sheets.push({ id, title, topic: 'Candlesticks', markets, bias, summary, read, check, trap, source, sourceName, kind })
}

candle('Bullish Engulfing', bullish, 'engulf',
  'After a decline, one green body covers the entire preceding red body.',
  'Compare the two opens and closes. In a strict example the green candle opens below the red close and finishes above the red open. The wicks may still overlap.',
  'Mark the higher high of the pair. A close above it shows that the rebound has reached beyond both candles. Check how far away the last lower high sits.',
  'A long green wick can stretch across the previous candle and disappear before the close. Use completed bodies for this test.', 'bull')

candle('Bearish Engulfing', bearish, 'engulf',
  'A red body swallows the preceding green body after an advance.',
  'Read from the first open to the second close. The second bar starts above the prior close, then erases the entire gain and more.',
  'Compare the next close with the lower wick of the pair. A move below both lows gives stronger evidence that sellers retained control.',
  'Two contrasting colors alone tell you very little. A small red candle inside a wide green body is closer to a harami.', 'schwab')

candle('Hammer', bullish, 'hammer',
  'A small body holds near the high after a deep lower wick interrupts a decline.',
  'Measure from the lower body edge to the low. A textbook hammer has a lower wick at least twice the body length, with little price above the body. Either body color can qualify.',
  'Look left for an area where selling previously stalled. Then see whether another candle can close above the hammer high.',
  'The same shape after a rally is called a hanging man. Where the candle appears changes the question it raises.', 'intro')

candle('Shooting Star', bearish, 'hammer',
  'A rally reaches higher, then leaves a small body near the bottom of a long upper wick.',
  'Start with the earlier climb. The push above the body should measure at least twice its height, while the lower wick stays short.',
  'Watch the next test of the low. A lower close, especially near an earlier ceiling, adds evidence of a failed push higher.',
  'A thin market can print a dramatic high on a tiny trade. Compare nearby ranges and volume before assigning weight to the wick.', 'intro')

candle('Inverted Hammer', bullish, 'inverted',
  'A long upper wick appears over a small body late in a decline.',
  'The candle records a push away from the lows that did not hold. Its body sits near the low with very little wick below it.',
  'Find out whether later closes reclaim the upper wick. A move above its tip would carry price beyond the whole failed bounce.',
  'An identical silhouette near a rally high has a different name and interpretation. Check the direction of the preceding swings first.', 'intro')

candle('Hanging Man', bearish, 'inverted',
  'A deep lower wick reveals a sizable selloff inside a bar that ends near its high during a rally.',
  'The body is small and the lower shadow is at least twice its height. Compare that dip with the shallow pullbacks earlier in the run.',
  'Watch for a close under the body, then compare it with the wick low. A recovery through the high weakens the reversal case.',
  'A recovery inside the bar also shows demand. The single wick cannot establish that the larger uptrend has ended.', 'intro')

candle('Doji', neutral, 'doji',
  'The open and close are nearly equal, even though price moved during the bar.',
  'Look for a narrow horizontal body between the high and low. Compare the size of the body with nearby candles and with the minimum price increment.',
  'Mark both tips. The next close outside that range reveals which side first carried price beyond the pause.',
  'A string of dojis in an inactive market may simply reflect few trades. Check turnover and the spread before reading a change of mood.', 'intro')

candle('Dragonfly Doji', bullish, 'dragonfly',
  'The open and close meet near the high, leaving almost the entire range below them.',
  'Trace the long tail to its low. After a slide, the recovery back to the opening price can draw attention to a possible floor.',
  'Compare the tail with previous lows, then watch whether subsequent closes build above the doji or fall back through its tail.',
  'A doji has virtually no body. A visible body with a similar long tail points to a hammer instead.', 'support')

candle('Gravestone Doji', bearish, 'dragonfly',
  'An advance leaves a long upper wick with the open and close together near the low.',
  'Measure from the top of the wick to the horizontal body. Nearly the entire intrabar gain vanished by the close.',
  'Look for a later close beneath the doji low and compare the tip with prior resistance. A sustained move over the tip weakens the rejection reading.',
  'One high print can distort an otherwise quiet interval. Check whether the surrounding candles traded anywhere near that price.', 'resistance')

candle('Long-Legged Doji', neutral, 'longDoji',
  'Price travels far on both sides of the open and ends almost where it began.',
  'Compare the high-to-low span with adjacent bars. This version has an unusually wide range and a close near the middle.',
  'Track both extremes. A close beyond one side differs from a second bar that spends its whole range inside the doji.',
  'The tiny body hides a large excursion. Estimating volatility from the distance between open and close alone misses that movement.', 'dict')

candle('Spinning Top', neutral, 'top',
  'Both wicks extend farther than the short but visible body between them.',
  'Read the two excursions separately. Price traded substantially above and below the body, yet the net change was modest.',
  'Compare the next few bodies with the spinning top. Longer bodies closing beyond its range can signal that the pause has ended.',
  'Color only tells you which edge of the small body is the close. It says little about the next bar.', 'intro')

candle('Candle Anatomy', neutral, 'anatomy',
  'One candle summarizes an interval with an open, a high, a low and a close.',
  'The body connects open and close. In this palette, green closes higher and red closes lower. The two wick tips mark the highest and lowest trades.',
  'Use the highlighted bar in the table. Subtract low from high for the range, then compare it with the absolute difference between open and close.',
  'You cannot reconstruct the order of the high and low from a single candle. A shorter interval may help resolve the path.', 'cme')

candle('Bullish Marubozu', bullish, 'marubozu',
  'A full green candle opens at the low and closes at the high, leaving no wicks.',
  'Check both ends of the body against the recorded range. In this strict version the entire range also measures the open-to-close gain.',
  'Compare the close with a nearby ceiling. Watch how much of the body subsequent closes give back, especially after an unusually wide move.',
  'No visible shadows does not imply an uninterrupted rise. Price may have crossed the middle of the candle repeatedly.', 'dict')

candle('Bearish Marubozu', bearish, 'marubozu',
  'A full red candle opens at its high and ends at its low without shadows.',
  'The upper body edge is the open and the lower edge is the close. Compare its length with the ranges of recent down bars.',
  'Locate the nearest previous floor. Persistent closes below it carry a different message from a quick recovery through the middle of the red body.',
  'A falling price alone cannot tell you how much traded. Check volume separately before assuming widespread selling.', 'dict')

candle('Bullish Harami', bullish, 'harami',
  'A long red body in a decline contains a smaller green body on the following bar.',
  'Mark the red open and close as boundaries. The second candle opens and closes between them, even if its wicks reach farther.',
  'Watch whether the next advance can reclaim the first open and then the pair’s high. A close below the lows favors continued weakness.',
  'An inside bar compares full ranges. Harami analysis focuses on the bodies, so the two tests can disagree.', 'bull', liquid)

candle('Bearish Harami', bearish, 'harami',
  'A small red body sits inside the previous long green body as a rally slows.',
  'Compare the second open to the first close and the second close to the first open. Both edges of the smaller body should stay inside.',
  'A move under the first candle’s open erases its gain. Compare later closes with the lowest wick of the pair for further evidence.',
  'The second body records a pause and may be followed by another high. A shrinking range alone cannot settle the direction.', 'bear', liquid)

candle('Bullish Harami Cross', bullish, 'cross',
  'A doji forms inside a long red body after prices have been falling.',
  'Find the two nearly identical prices that form the doji’s open and close. They lie between the open and close of the red bar.',
  'Compare a rebound with the top of the first body. A sustained recovery there would erase the loss that preceded the pause.',
  'The cross can appear well below a previous swing high. Even a local bounce may leave the broader trend intact.', 'dict', liquid)

candle('Bearish Harami Cross', bearish, 'cross',
  'A doji interrupts an advance while remaining inside the previous green body.',
  'The second open retreats from the prior high close. By the end of the next interval price is back near that second open.',
  'Check which edge of the wide green candle gives way first. A close below the pair adds weight to the bearish interpretation.',
  'A small red body and a doji differ in how far the close strays from the open. Check the numbers on a compressed chart.', 'dict', liquid)

candle('Piercing Line', bullish, 'pierce',
  'A lower opening gives way to a green close more than halfway up the prior red body.',
  'Add the previous open and close and divide by two. In the traditional session pattern the next open falls below the prior low, then the close clears that midpoint.',
  'Compare the recovery with the first open. A later close above it would complete the recovery of the first body.',
  'A move that only touches the midpoint during the session falls short. Use the closing price and check that the chart has real session gaps.', 'bull', session)

candle('Dark Cloud Cover', bearish, 'pierce',
  'A gap above the previous high reverses into a close below the midpoint of a long green body.',
  'Calculate halfway between the prior open and close. The second session in this example gives back more than half of that gain but ends above the first open.',
  'Check whether later closes lose the first open. A quick recovery through the gap high would cast doubt on the reversal.',
  'A lower wick through the midpoint is insufficient if the body recovers by the close. Use matching session hours for both candles.', 'schwab', session)

candle('Morning Star', bullish, 'star',
  'A long red candle, a small lower body and a strong green recovery form a three-session turn.',
  'Start with the gap down to the small middle body. In this classic version the third body gaps up from the star and closes beyond the midpoint of the first red body.',
  'Compare the third close with the old red open. Mark the star’s low as the point that the rebound needs to leave behind.',
  'A lower middle candle by itself says little. Until the third close, the sequence could simply be a pause in the decline.', 'bull', session)

candle('Evening Star', bearish, 'star',
  'A small body above a strong green candle precedes a sharp retreat into that candle’s body.',
  'The first rise extends an uptrend. The middle body gaps higher, then the third session retreats and closes below the first body’s halfway point.',
  'Watch how price behaves near the bottom of the green body. A break there erases the whole first advance.',
  'The star can close either color. How far the third candle retraces the first move matters more than the color of the middle bar.', 'bear', session)

candle('Morning Doji Star', bullish, 'dojiStar',
  'A doji sits below a long red body before a third session recovers most of the loss.',
  'Compare the middle session’s open with its close. Both sit below the preceding red body and nearly coincide, leaving a small cross.',
  'Use the first body’s midpoint as a test for the third close. Then check whether the low of the cross survives any pullback.',
  'The wicks of a doji star may touch surrounding candles. Full separation on both sides is a stricter pattern called an abandoned baby.', 'dict', session)

candle('Evening Doji Star', bearish, 'dojiStar',
  'An uptrend pauses at a higher doji, then a red candle erases over half the preceding green body.',
  'Check that the narrow cross stands above the first body. The third candle closes below the midpoint between the first open and close.',
  'Compare a later rebound with the doji level. If closes resume above the cross, sellers failed to defend the reversal.',
  'A doji can occur mid-rally without a deep red follow-up. Including an unfinished third bar can turn that pause into a misleading signal.', 'dict', session)

candle('Bullish Abandoned Baby', bullish, 'island',
  'Two complete price gaps isolate a doji at the bottom of a decline.',
  'Read the entire middle range. Even the doji high sits beneath the low of each adjacent candle. The final candle closes higher than its open.',
  'Compare the next pullback with the gap above the doji. A falling close that returns to the isolated range challenges the recovery.',
  'Missing trades or inconsistent session settings can create false gaps. Confirm both gaps with the same session definition.', 'bull', session)

candle('Bearish Abandoned Baby', bearish, 'island',
  'An isolated doji above both neighboring ranges marks a possible turn after a climb.',
  'Measure from the doji low to each adjacent high. Both gaps must remain open even after accounting for wicks. The third session finishes red.',
  'A lower close after the final red bar supports the reversal. A rally that fills the second gap puts the isolated high back in play.',
  'Checking body edges alone confuses this rare formation with an evening doji star. Inspect the precise high and low values.', 'bear', session)

candle('Three White Soldiers', bullish, 'soldiers',
  'Three strong green bodies step higher after a decline, each closing near its high.',
  'Compare candles two and three with their predecessors. Each opens within the previous body and pushes above its close. The traditional name refers to unfilled up candles.',
  'Compare the third close with the most recent lower high. If the climb pauses, see whether the last green body holds most of its gain.',
  'An extended rally with shrinking bodies and increasingly long upper wicks tells a different story. Check the starting trend and the quality of the closes.', 'dict', liquid)

candle('Three Black Crows', bearish, 'soldiers',
  'Three long red candles close progressively lower after a rally.',
  'Trace the second and third opens into the prior bodies. Each rally attempt then gives way to another close near the bottom of its range.',
  'Compare the final low with a previous pullback low. A break of that floor adds information beyond the sequence of red bodies.',
  'Three red bars can cluster inside a sideways range. Without an earlier advance there is little evidence of a bearish reversal.', 'dict', liquid)

candle('Rising Three Methods', bullish, 'methods',
  'A wide green candle contains a three-bar pause before a fifth bar closes above the original high.',
  'Draw lines at the first candle’s wick tips. All three smaller bars should stay inside that range, often drifting down against an existing rise.',
  'Check the fifth close against the first high. A later pullback can show whether that breakout level holds.',
  'The name counts the middle bars. Stopping after three candles omits the evidence that the uptrend resumed.', 'dict', liquid)

candle('Falling Three Methods', bearish, 'methods',
  'Three small candles pause inside the first red range before a fifth candle breaks to a lower close.',
  'Mark the whole range of the first large selloff. The middle recovery stays within it, then another long red body reaches below the first low.',
  'Inspect where the fifth candle finishes. A temporary push below support followed by a close inside weakens the continuation reading.',
  'A recovery above the high of the first red candle breaks containment. Redrawing the first range after the fact hides that failure.', 'dict', liquid)

candle('Upside Tasuki Gap', bullish, 'tasuki',
  'A gap between two green candles stays partly open after a red retracement.',
  'Find the empty interval from the first high to the second low. The red session opens inside the second green body and closes within the gap.',
  'Track the remaining distance to the first high. A later push over the second high supports continuation, while a full gap fill challenges it.',
  'Session boundaries matter. Dropping extended-hours trades can make a gap appear where a continuous chart shows overlap.', 'dict', session)

candle('Downside Tasuki Gap', bearish, 'tasuki',
  'A green recovery after two falling red sessions only partially fills the gap between them.',
  'The second high lies below the first low. The third open sits inside the second body, then the close rises into the interval between those wick tips.',
  'Compare the remaining gap with any later bounce. A new low beneath the second candle would show renewed selling.',
  'A recovery through the first low closes the entire gap. Check exact prices instead of relying on the spacing between bodies.', 'dict', session)

candle('Stick Sandwich', bullish, 'sandwich',
  'Two red candles close at the same level with a green recovery between them.',
  'Compare the first and third closing prints. The final red body erases the middle gain but ends on the same price as the first loss.',
  'Watch for a close beyond the high of the three bars. A new close below the matching level challenges the idea of support.',
  'Two matching closes can coexist with very different wick lows. Treat the shared close as a reference and still inspect the whole range.', 'dict', liquid)

candle('Advance Block', bearish, 'block',
  'Three green candles continue a rally with progressively smaller bodies.',
  'Compare each open-to-close gain with the one before. The market still reaches higher closes but makes less progress with each bar.',
  'Check whether the next decline can erase the last body and undercut a prior swing low. A fresh, wide green body weakens the slowdown case.',
  'A slowing advance can become a pause. Calling a top from three green candles alone ignores the absence of a downside break.', 'schwab', liquid)

candle('Upside Gap Two Crows', bearish, 'twoCrows',
  'Two red candles above a green advance show a failed attempt to hold a higher opening.',
  'The second session gaps up and closes red. The next red body covers that first red body completely, yet its close still sits above the first green close.',
  'Track the bottom of the remaining gap. If later closes cut into the green body, the market has given up the opening premium.',
  'If the third body already closes below the first green close, the required separation is gone. Measure the body edges precisely.', 'dict', session)

function pattern(title, bias, kind, page, summary, read, check, trap, markets = all) {
  const id = title.toLowerCase().replaceAll(' ', '-')
  const source = page ? base + 'chart-patterns/' + page : 'https://www.fidelity.com/viewpoints/active-investor/trading-in-a-channel'
  const sourceName = page ? 'StockCharts · ' + title : 'Fidelity · Trading in a Channel'
  sheets.push({ id, title, topic: 'Chart Patterns', markets, bias, summary, read, check, trap, source, sourceName, kind })
}

pattern('Head and Shoulders', bearish, 'shoulders', 'head-and-shoulders-top',
  'Three peaks form after an advance. The middle one rises highest, then the right shoulder falls short.',
  'Connect the two lows on either side of the head. This support line is the neckline. The lower right peak is an early warning that the uptrend has lost momentum.',
  'Look for a close below the neckline. On a bounce, see whether the old floor has become a ceiling. A return through the right shoulder weakens the reversal.',
  'The shoulders can differ in width or height. Forcing them to match can distract from the more useful question of whether support actually broke.')

pattern('Inverse Head and Shoulders', bullish, 'shoulders', 'head-and-shoulders-bottom',
  'A deep low separates two shallower troughs as a downtrend begins to lose momentum.',
  'Trace the two recovery peaks to draw the neckline. The right trough holds above the deepest low, the first sign that the earlier sequence of lower lows has changed.',
  'Compare turnover during a push above the neckline with turnover inside the base. A close above followed by a successful retest adds evidence.',
  'A higher low can form under intact resistance. Until price clears the neckline, the base can still widen or fail.')

pattern('Double Top', bearish, 'double', 'double-top-reversal',
  'Two similar highs bracket a pullback near the end of an advance.',
  'Find an M shape with a clear decline between the peaks. The bottom of that decline defines support and the point at which the reversal can complete.',
  'Track whether the second decline closes below the intervening low. A rebound that stalls beneath it helps distinguish a breakdown from a quick dip.',
  'Two nearby highs can mark the top of an ongoing range. The second high alone leaves the lower support level untested.')

pattern('Double Bottom', bullish, 'double', 'double-bottom-reversal',
  'Two lows at a similar price frame a rebound and form a potential W-shaped base.',
  'Find the reaction high between the two lows. This peak sets the hurdle for the second recovery. Small differences between the lows are common.',
  'Watch for a close above the reaction high, then compare any pullback with the old ceiling. A drop through both lows breaks the base.',
  'Two adjacent red bars with nearly matching lows lack the meaningful intervening rally that defines the W.')

pattern('Triple Top', bearish, 'triple', 'triple-top-reversal',
  'A rally tests a ceiling three times before a potential break of the intervening lows.',
  'Mark the three peaks and both troughs. If the troughs differ, use the deeper one as the stricter support test.',
  'Compare the decline after the third peak with both earlier declines. A lower close on expanding volume offers more evidence of change.',
  'Price can continue oscillating inside a rectangle. A fourth approach to the ceiling is possible while support holds.', liquid)

pattern('Triple Bottom', bullish, 'triple', 'triple-bottom-reversal',
  'Three attempts to extend a decline stall near the same floor.',
  'Look for two distinct rebounds separating the lows. The higher intervening peak is the hurdle for a complete recovery out of the base.',
  'A close above both rebound highs signals a new local high. Check whether pullbacks can now find support near that area.',
  'Frequent tests of a floor also expose it to repeated selling. Counting the lows alone cannot tell you how much demand remains.', liquid)

pattern('Bull Flag', bullish, 'flag', 'flag-pennant',
  'A sharp climb pauses inside a short, downward-sloping channel.',
  'Separate the steep flagpole from the slower pullback. Draw parallel lines through the pullback highs and lows. Compare the depth of the pause with the height of the pole.',
  'Watch for a move above the upper line and compare volume with the quieter pause. Next, check whether price can exceed the pole high.',
  'A deep decline that retraces the entire pole leaves little of the original impulse. A downward channel by itself lacks the required context.')

pattern('Bear Flag', bearish, 'flag', 'flag-pennant',
  'A steep drop gives way to a short upward drift between nearly parallel lines.',
  'Measure how far the bounce retraces the selloff. Its upward slope should be modest relative to the preceding drop.',
  'A close under the lower channel line raises the possibility of another leg down. Compare the next low with the bottom of the pole.',
  'A sharp recovery through the origin of the selloff undermines the flag. Resist stretching the lines around every new high.')

pattern('Bull Pennant', bullish, 'pennant', 'flag-pennant',
  'An abrupt advance narrows into a small triangle of lower highs and higher lows.',
  'Trace the pole first. During the pause the two boundaries converge, so the final swings cover less distance than the first few.',
  'Look for a close over the falling upper edge and then the pole high. Compare activity on the break with activity during the compression.',
  'A long, slow triangle without a distinct prior impulse belongs in a different category. The pole gives this setup its continuation bias.')

pattern('Bear Pennant', bearish, 'pennant', 'flag-pennant',
  'A short, tightening range follows a rapid fall in price.',
  'Connect the lower highs and higher lows after the decline. Both edges move inward, distinguishing this pause from a rising bear flag.',
  'Watch the lower boundary and the prior impulse low as separate tests. A move under the line can still stop above the old low.',
  'A narrowing range can break upward. Its shape describes compression and cannot ensure a second selloff.')

pattern('Ascending Triangle', bullish, 'triangle', 'ascending-triangle',
  'Rising lows compress price against a nearly flat ceiling.',
  'Connect at least two similar peaks, then draw a rising line through the pullbacks. Each dip gives back less ground before price returns toward resistance.',
  'Compare the close with the full band of prior highs. A successful return to the old ceiling from above can reinforce the breakout reading.',
  'A series of higher lows can end with a break in the opposite direction. Keep the rising support line visible while studying the ceiling.')

pattern('Descending Triangle', bearish, 'triangle', 'descending-triangle',
  'Lower rebound highs press toward a common horizontal floor.',
  'Locate repeated lows near one price. The rallies between them grow smaller, creating a descending line above the flat support level.',
  'Check the close against the cluster of lows and watch for a rebound from underneath. A break above the falling highs weakens the bearish reading.',
  'A lone dip beneath the floor can reverse before the bar closes. Compare the actual close with the full support zone.')

pattern('Symmetrical Triangle', neutral, 'symmetry', 'symmetrical-triangle',
  'A falling upper edge and rising lower edge squeeze successive swings together.',
  'Use two or more independent turning points for each line. Both sides slope toward the center, so neither side holds a fixed price.',
  'Observe which boundary a completed bar clears first. Watch whether a second move carries beyond the previous swing in that direction.',
  'Near the tip, even a tiny move can cross a line. Compare the break with the typical size of a bar before inferring expansion.')

pattern('Falling Wedge', bullish, 'wedge', 'falling-wedge',
  'Both boundaries descend, but the highs fall faster than the lows.',
  'Trace the lower highs and the shallower line through the lows. The gap shrinks as each new decline covers less distance.',
  'Check whether a close through the steeper upper boundary also clears the most recent rebound high. The second test helps gauge the strength of the recovery.',
  'Parallel descending lines form a channel. Without narrowing swings the argument for fading downside momentum is weaker.')

pattern('Rising Wedge', bearish, 'wedge', 'rising-wedge',
  'Higher highs continue as the rising lows catch up and narrow the range.',
  'Compare the two slopes. Support rises more rapidly than resistance, leaving progressively less room for the next rally.',
  'Watch for a close under the steeper support line, then compare the decline with the last pullback low.',
  'A steep chart can make almost any two lines look close together. Compare actual distances between highs and lows using one consistent scale.')

pattern('Rectangle', neutral, 'rectangle', 'rectangle',
  'Price travels between a horizontal floor and ceiling through several distinct swings.',
  'Find at least two reactions on each side. Compare the middle of the range with the edges, where earlier swings changed direction.',
  'Mark the first close outside either boundary. A return through the same line and back toward the middle exposes a possible false break.',
  'A rectangle can resolve in either direction. Assuming the next move from the preceding trend alone leaves the other edge unexamined.')

pattern('Rounding Bottom', bullish, 'round', 'rounding-bottom',
  'A decline slows, flattens into a broad base and gradually turns higher.',
  'Study this longer-term pattern on a wider time scale for context. The left side loses steepness, the middle spends time near the lows, then the right side accelerates.',
  'Compare the recovery with the reaction high that preceded the bowl. Check whether volume has picked up as price approaches that rim.',
  'A fast V-shaped bounce skips the extended base. Zooming too far into a few bars can hide that difference.', liquid)

pattern('Cup and Handle', bullish, 'cup', 'cup-with-handle',
  'A rounded pullback returns to its old high, then forms a smaller dip near the rim.',
  'Look for an advance into the left rim and a U-shaped recovery. The handle should be shallow compared with the cup and sit in its upper part.',
  'Use the rim as a separate checkpoint after the handle recovers. Compare activity on the move through the rim with the quieter handle.',
  'A second drop to the bottom of the cup creates a different structure. Look at the depth of the handle before naming the pattern.', liquid)

pattern('Broadening Top', bearish, 'broad', 'broadening-top-or-megaphone-top',
  'A climb gives way to widening swings, with higher peaks and deeper pullbacks.',
  'Extend lines through the peaks and troughs. The gap grows like a megaphone, so each side can make a fresh extreme without settling the trend.',
  'Compare the latest decline with the expanding lower line. A sustained move beyond it supplies more evidence than a marginal new low.',
  'Increasing volatility makes the average swing a poor guide to the next one. A break through the upper line remains possible.', liquid)

pattern('Bullish Measured Move', bullish, 'measure', 'measured-move-bullish',
  'An initial advance and a partial retracement provide a reference for the length of a second climb.',
  'Subtract the first low from the first peak. Add that distance to the pullback low to mark the equal-leg projection on a linear price scale.',
  'Compare the recovery with the first peak before examining the projection. The table separates the previous peak, the pullback and the calculated level.',
  'The projected price is a ruler. A second leg can stall early, exceed the reference or never develop.', liquid)

pattern('Bearish Measured Move', bearish, 'measure', 'measured-move-bearish',
  'A selloff and partial rebound set up a comparison with a possible second decline.',
  'Measure from the first peak to the first trough. Subtract that distance from the rebound high to find the equal-leg projection on this linear chart.',
  'Check whether the second decline first takes out the initial low. Compare the last price with the projection to see how far the second leg traveled.',
  'Moving the rebound anchor after every fluctuation makes the projection hard to evaluate. Fix the swing points before comparing legs.', liquid)

pattern('Rising Channel', bullish, 'channel', null,
  'Higher highs and higher lows progress between roughly parallel rising boundaries.',
  'Connect two pullback lows, then slide a parallel line through the swing highs. Check that subsequent dips and rallies respect both boundaries.',
  'Compare the next advance with the upper line. An upside break suggests acceleration, while a lower swing low would challenge the trend itself.',
  'The upper line also rises with time. Exceeding yesterday’s peak can still leave price comfortably inside today’s channel.')

pattern('Falling Channel', bearish, 'channel', null,
  'Lower peaks and troughs descend between two nearly parallel lines.',
  'Start with the falling rally highs and extend a parallel line through the lows. The space between the two lines estimates the usual swing width.',
  'Watch the lower edge for acceleration. If a rebound clears the upper edge, compare its high with the last rally peak before calling a reversal.',
  'A flat price can cross a falling line just because time passed. Check whether the swing highs have actually turned upward.')

// Normalized candle tuples contain open, close, upper wick length and lower
// wick length. Mirrored pairs share one geometry, reflected before display.
const green = '#3ae6ae', red = '#ff657c', blue = '#72b6ff'
const n = v => Number(v.toFixed(2))
const price = v => v.toFixed(2)
const path = points => 'M' + points.map(([x,y]) => n(x) + ' ' + n(y)).join('L')
const figure = (body, title) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" role="img" aria-label="' + title + '">' + body + '</svg>'
const ordinal = ['First','Second','Third','Fourth','Fifth']
function noise(id, variant) {
  let seed = id.split('').reduce((a,c) => Math.imul(a ^ c.charCodeAt(0), 16777619), variant + 1)
  return (a = 0, b = 1) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return a + (b - a) * seed / 4294967296
  }
}

function bodies(kind, r, v) {
  const k = v % 2 ? -1 : 1
  switch (kind) {
    case 'engulf': return [[21 + r(-3,2), 0, r(4,10), r(5,11)], [-r(3,6), r(34,45), r(4,10), r(5,10)]]
    case 'hammer': return [[0, k*r(8,12), r(.5,3), r(28,39)]]
    case 'inverted': return [[0, k*r(8,12), r(28,39), r(.5,3)]]
    case 'doji': return [[0, 0, r(10,14), r(9,15)]]
    case 'dragonfly': return [[0, 0, 0, r(29,42)]]
    case 'longDoji': return [[0, 0, r(25,37), r(25,37)]]
    case 'top': return [[0, r(6,9), r(13,18), r(14,19)]]
    case 'anatomy': return [[0, r(18,26), r(8,16), r(6,14)]]
    case 'marubozu': return [[0, r(28,40), 0, 0]]
    case 'harami': return [[r(30,36), 0, r(2,6), r(4,8)], [r(3,9), r(14,19), r(3,7), r(2,7)]]
    case 'cross': {
      const mid = r(9,21)
      return [[r(30,36), 0, r(2,5), r(4,9)], [mid, mid, r(6,10), r(6,10)]]
    }
    case 'pierce': return [[r(33,37), 0, r(3,7), r(4,6)], [-r(9,13), r(21,29), r(3,8), r(3,6)]]
    case 'star': return [[r(31,37), 0, r(3,6), r(4,7)], [-10, -10 + 4*k, r(3,7), r(4,8)], [0, r(22,29), r(2,6), r(3,7)]]
    case 'dojiStar': return [[r(29,36), 0, r(3,6), r(4,7)], [-9, -9, r(6,9), r(5,9)], [0, r(21,29), r(3,6), r(3,7)]]
    case 'island': return [[r(24,31), 0, r(2,6), r(2,4)], [-15, -15, r(3,6), r(4,7)], [1, r(22,30), r(4,7), r(2,5)]]
    case 'soldiers': return [[0, r(18,22), r(1,3), r(3,6)], [r(10,15), r(32,36), r(1,3), r(2,5)], [r(25,29), r(48,53), r(1,3), r(3,5)]]
    case 'methods': return [[0, r(32,36), r(3,6), r(3,6)], [30, r(22,25), 3, 3], [23, r(14,17), 3, 5], [16, r(6,10), 4, 2], [8, r(46,51), r(2,5), r(3,6)]]
    case 'tasuki': return [[0, 20, r(2,4), r(3,6)], [39, r(52,59), r(4,7), r(2,4)], [r(45,50), r(28,32), r(2,5), r(1,3)]]
    case 'sandwich': return [[r(19,24), 0, r(3,6), r(4,7)], [4, r(23,29), r(4,7), r(2,5)], [r(30,35), 0, r(3,6), r(4,9)]]
    // These two bearish-only geometries are defined upside down here.
    case 'block': return [[0, -r(24,28), r(3,5), 2], [-22, -38, r(2,5), 6], [-36, -r(43,47), r(2,4), 10]]
    case 'twoCrows': return [[0, -26, r(3,6), 3], [-47, -39, 3, r(2,4)], [-53, -r(32,36), r(2,4), 3]]
    default: throw new Error('Unknown candle ' + kind)
  }
}

// Each worked example starts with a measurement the reader can reproduce
// from the table. These use the rounded prices actually printed there.
function candleReading(kind, bars, flip) {
  const [a,b,c] = bars
  const body = q => Math.abs(q.o-q.c)
  const range = q => q.h-q.l
  const upper = q => q.h-Math.max(q.o,q.c)
  const lower = q => Math.min(q.o,q.c)-q.l
  const midpoint = n((a.o+a.c)/2)
  const tail = (kind === 'inverted') !== flip ? 'upper' : 'lower'
  switch (kind) {
    case 'engulf': return 'The second body spans '+price(body(b))+', '+(body(b)/body(a)).toFixed(1)+' times the first body.'
    case 'hammer':
    case 'inverted': return 'The '+tail+' wick measures '+((tail === 'lower' ? lower(a) : upper(a))/body(a)).toFixed(1)+' times the body.'
    case 'doji':
    case 'longDoji':
    case 'dragonfly': return 'Price covers a range of '+price(range(a))+' yet opens and closes at '+price(a.c)+'.'
    case 'top': return 'The body of '+price(body(a))+' is shorter than the upper wick of '+price(upper(a))+' and lower wick of '+price(lower(a))+'.'
    case 'anatomy': return 'The body covers '+price(body(a))+' of a '+price(range(a))+' range, or '+Math.round(body(a)/range(a)*100)+'%.'
    case 'marubozu': return 'Both range and body measure '+price(body(a))+'.'
    case 'harami': return 'The second body measures '+Math.round(100*body(b)/body(a))+'% of the first.'
    case 'cross': return 'The doji at '+price(b.c)+' sits inside a body stretching from '+price(Math.min(a.o,a.c))+' to '+price(Math.max(a.o,a.c))+'.'
    case 'pierce':
    case 'star':
    case 'dojiStar': return 'The '+(c ? 'third' : 'second')+' close at '+price((c||b).c)+' sits '+(flip?'below':'above')+' the first body’s midpoint near '+price(midpoint)+'.'
    case 'island': return 'The gaps to either side of the doji measure '+price(flip?b.l-a.h:a.l-b.h)+' and '+price(flip?b.l-c.h:c.l-b.h)+'.'
    case 'block':
    case 'soldiers': return 'The three body lengths are '+bars.map(q=>price(body(q))).join(', ')+', in order.'
    case 'methods': return 'The fifth close clears the first '+(flip?'low':'high')+' by '+price(Math.abs(bars[4].c-(flip?a.l:a.h)))+'.'
    case 'tasuki': return 'The gap measures '+price(flip?a.l-b.h:b.l-a.h)+'. The third close sits '+price(flip?a.l-c.c:c.c-a.h)+' from the far edge.'
    case 'sandwich': return 'The first and third closes match at '+price(a.c)+' despite a bounce of '+price(b.c-a.c)+' between them.'
    case 'twoCrows': return 'The last red close remains '+price(c.c-a.c)+' above the first green close.'
    default: throw new Error('Missing calculation for ' + kind)
  }
}

// Vary the approach independently of the resolution. Subsequent candles are
// anchored to this particular formation's high and low, never a fixed target.
const approaches = [
  [48, 34, 39, 23, 13, 0],
  [29, 14, 22, 9, 15, 0],
  [68, 61, 39, 42, 30, 0],
  [40, 22, 36, 31, 9, 0]
]
function candleStudy(sheet, i, r) {
  const v = Math.floor(i / 4), ending = i % 4
  const kind = sheet.kind
  const flip = sheet.bias === bearish || (sheet.bias === neutral && (v === 1 || v === 3))
  const sign = flip ? -1 : 1
  const continuation = ['methods', 'tasuki','marubozu'].includes(kind)
  const set = bodies(kind, r, v)
  const first = set[0][0]
  const high = Math.max(...set.map(([o,c,h]) => Math.max(o,c)+h))
  const low = Math.min(...set.map(([o,c,h,l]) => Math.min(o,c)-l))
  const mid = (low + high)/2, span = high - low
  const before = approaches[v].map((value,j) => first + (continuation ? -1 : 1) * (value + (j < 5 ? r(-2,2) : 0)))
  if (kind === 'inverted') before[5] += 5
  const last = set.at(-1)[1]
  const end = high + r(31,43)
  const after = [
    [high + r(3,9), high + 18, high + 11, high + 27, end],
    [high + 9, high + 17, high + 1, high + 12, end - 6],
    [high + 6, high - span * .24, mid, low + span * .2, low - r(9,20)],
    [mid + span * .13, mid - span * .2, mid + span * .29, mid - span * .22, mid + span * r(-.12,.12)]
  ][ending]
  if (ending === 0 && Math.abs(last - high) > 25) after[0] = last + (high - last)*.6
  function context(values) {
    return values.slice(1).map((c,j) => [values[j] + r(-1.8,1.8), c, r(3,9), r(3,9)])
  }
  const raw = [...context(before), ...set, ...context([last, ...after])]
  const basePrice = [96, 32, 219, 58][v] + r(0,6)
  const step = [.082, .036, .195, .055][v] * r(.8,1.25)
  const scale = value => n(basePrice + sign * value * step)
  const bars = raw.map(([o,c,h,l]) => {
    const upper = scale(Math.max(o,c)+h), lower = scale(Math.min(o,c)-l)
    return {o: scale(o), c: scale(c), h: Math.max(upper,lower), l: Math.min(upper,lower)}
  })
  const min = Math.min(...bars.map(b=>b.l)), max = Math.max(...bars.map(b=>b.h))
  const dy = 122/(max-min)
  const dx = 285/(bars.length-1)
  const x = j => n(17.5 + j*dx)
  const y = p => n(141 - (p-min)*dy)
  const color = sheet.bias === neutral ? blue : flip ? red : green
  const top = y(scale(flip ? low : high)), bottom = y(scale(flip ? high : low))
  const left = n(x(5)-dx*.55), right = n(320-left)
  let svg = '<rect x="'+left+'" y="'+n(top-8)+'" width="'+n(right-left)+'" height="'+n(bottom-top+16)+'" rx="5" fill="'+color+'" fill-opacity=".07" stroke="'+color+'" stroke-opacity=".56" stroke-width="1" stroke-dasharray="3 3"/>'
  const level = y(scale(high))
  svg += '<path d="M'+right+' '+level+'H310" stroke="'+color+'" stroke-width="1" stroke-dasharray="4 4" stroke-opacity=".55"/>'
  bars.forEach(({o,c,h,l},j) => {
    const focus = j >= 5 && j < 5 + set.length
    const width = n(dx*(focus ? .65 : .53))
    const ink = o === c ? '#cfddf2' : c > o ? green : red
    const body = Math.max(2, n(Math.abs(y(o)-y(c))))
    const bodyY = n((y(o)+y(c)-body)/2)
    const opacity = focus ? 1 : j === 0 || j === bars.length - 1 ? .6 : .84
    svg += '<g class="candle" style="--i:'+j+'" fill="'+ink+'" opacity="'+opacity+'">'
      +'<path d="M'+x(j)+' '+y(h)+'V'+y(l)+'" stroke="'+ink+'" stroke-width="1.55" stroke-linecap="round"/>'
      +'<rect x="'+n(x(j)-width/2)+'" y="'+bodyY+'" width="'+width+'" height="'+body+'" rx="1.3"/></g>'
  })
  const focusBars = bars.slice(5, 5+set.length)
  const rows = focusBars.map((bar,j) => [ordinal[j], bar])
  if (set.length < 3) rows.unshift(['Before', bars[4]])
  if (set.length < 4) rows.push(['Next',bars[5+set.length]])
  rows.push(['Last',bars.at(-1)])
  const trigger = price(scale(high)), other = price(scale(low)), result = price(bars.at(-1).c)
  const toward = flip ? 'below' : 'above'
  const away = flip ? 'above' : 'below'
  const edge = flip ? 'low' : 'high'
  const opposite = flip ? 'high' : 'low'
  const movement = flip ? 'down' : 'up'
  const label = ['Steady', 'Choppy', 'Steep', 'Uneven'][v] + (continuation === flip ? ' decline' : ' rise')
    + ' · ' + [flip?'Breakdown':'Breakout', 'Retest', 'Failed break', 'Inside closes'][ending]
  const note = [
    'Later closes move '+toward+' the highlighted '+edge+' of '+trigger+'. Even with a brief pullback, the last close of '+result+' stays beyond that level.',
    'After breaking '+toward+' '+trigger+', the third follow-up candle closes at '+price(bars.at(-3).c)+' near that boundary. Price then moves farther '+movement+' to '+result+'.',
    'The first move '+toward+' '+trigger+' is short-lived. Price turns and ends at '+result+', '+away+' the pattern’s '+opposite+' of '+other+'.',
    'All five later closes stay between '+price(scale(flip ? high : low))+' and '+price(scale(flip ? low : high))+'. A wick outside that interval would still differ from a close beyond it.'
  ][ending]
  return {
    svg: figure(svg, sheet.title + ' · ' + label), label, note: candleReading(kind,focusBars,flip)+' '+note,
    columns: ['Bar', 'Open', 'Low – High', 'Close'],
    rows: rows.map(([name,b])=>[name, price(b.o), price(b.l)+' – '+price(b.h), price(b.c)])
  }
}


// Normalized time runs from 0 to 100. The tested boundary crosses zero
// at time 76. Sloping trend lines are evaluated at each actual swing.
function shape(kind, v, r, flip) {
  const landmarks = [], points = [], guides = []
  const high = flip ? 'Low' : 'High', low = flip ? 'High' : 'Low'
  const pole = kind === 'flag' || kind === 'pennant'
  const start = pole ? [26,18,34,22][v] : [15, 7, 24, 18][v]
  const t = x => start + (76-start)*x/100
  const swing = (x,y,label) => {
    const pt = [x,y]
    points.push(pt)
    if (label) landmarks.push([label,pt])
  }
  const line = (a,b,fn) => guides.push([[a,fn(a)],[b,fn(b)]])
  const width = [1,1.09,.88,1.21][v]
  let slope = 0
  const edge = x => (x-76)*slope
  let projection = null
  switch (kind) {
    case 'shoulders':
    case 'double':
    case 'triple': {
      const head = kind === 'shoulders'
      const deep = r(46,52)
      const shallow = r(26,30)
      slope = head ? [0,.075,-.11,.145][v] : 0
      swing(0, r(13,24))
      swing(start*.37, 8)
      swing(start*.57, 13)
      if (kind === 'double') {
        swing(t(10), -deep, 'First '+low.toLowerCase())
        swing(t(49), 0)
        swing(t(82), -deep+r(-3,3), 'Second '+low.toLowerCase())
        line(start,79,()=>-deep)
      } else {
        const s = head ? shallow : deep
        swing(t(6), edge(t(6))-s, head ? 'Left shoulder' : 'First '+low.toLowerCase())
        swing(t(25), edge(t(25)))
        swing(t(46), edge(t(46))-deep, head ? 'Head' : 'Second '+low.toLowerCase())
        swing(t(66), edge(t(66)))
        swing(t(84), edge(t(84))-s+r(-3,3), head ? 'Right shoulder' : 'Third '+low.toLowerCase())
        if (!head) line(start,77,()=>-deep)
      }
      line(start*.5, 95, edge)
      break
    }
    case 'round':
    case 'cup': {
      const cup = kind === 'cup'
      swing(0,cup ? -r(35,44) : r(9,14))
      swing(start*.52, cup ? -10 : -8)
      swing(start, 0, 'Left rim')
      const bottom = -r(31,43)
      const finish = cup ? 73 : 100
      for (let j=1; j < 10; j++) {
        swing(t(finish*j/10), bottom*(1-Math.pow((j-5)/5,2)), j===5?'Base':null)
      }
      if (cup) {
        swing(t(finish), 0)
        swing(t(80), -7)
        swing(t(83), -4)
        swing(t(91), bottom*.34, 'Handle low')
      }
      line(start*.6,95,edge)
      break
    }
    case 'measure': {
      const leg = 50
      const retrace = [21,27,17,30][v]
      swing(0,-leg,'Start')
      swing(t(16),-17)
      swing(t(29),-24)
      swing(t(48),0,'First '+high.toLowerCase())
      swing(t(61),-retrace*.76)
      swing(t(67),-retrace*.56)
      swing(t(75),-retrace,flip ? 'Rebound' : 'Pullback')
      line(t(34),92,edge)
      projection = leg-retrace
      line(t(75),100,()=>projection)
      break
    }
    default: {
      const contracting = kind === 'pennant' || kind === 'symmetry'
      const broad = kind === 'broad'
      const channel = kind === 'channel'
      if (channel) slope = r(.38,.56)
      if (kind === 'wedge') slope = -r(.64,.84)
      if (kind === 'flag') slope = -r(.22,.36)
      if (broad) slope = r(.25,.4)
      if (contracting) slope = -r(.22,.34)
      const initial = pole ? r(24,30) : broad ? 17 : channel ? r(22,29) : r(38,44)
      const end = kind === 'triangle' ? 7 : contracting ? 7 : broad ? 54 : kind === 'wedge' ? 16 : initial
      const lower = x => edge(x)-width*(initial+(end-initial)*(x-start)/(76-start))
      swing(0, pole ? -r(55,65) : kind === 'wedge' ? edge(start)+14 : broad ? 17 : lower(start)-r(9,15))
      swing(start*.35, kind === 'wedge' ? edge(start)+5 : pole ? -43 : broad ? -8 : lower(start)-4)
      if (v !== 1) swing(start*.5, kind === 'wedge' ? edge(start)+9 : pole ? -46 : broad ? 1 : lower(start)-11)
      if (broad) {
        swing(start,lower(start),'High 1')
        swing(t(20),edge(t(20)))
        swing(t(40),lower(t(40)),'High 2')
        swing(t(60),edge(t(60)))
        swing(t(80),lower(t(80)),'High 3')
      } else if (kind === 'wedge') {
        swing(start,lower(start),low+' 1')
        swing(t(17),edge(t(17)),high+' 1')
        swing(t(37),lower(t(37)))
        swing(t(50),edge(t(50)))
        swing(t(63),lower(t(63)),low+' 3')
        swing(t(76),edge(t(76)),high+' 3')
        swing(t(89),lower(t(89)))
      } else {
        swing(start,edge(start),pole ? 'Pole '+high.toLowerCase() : high+' 1')
        swing(t(20),lower(t(20)),low+' 1')
        swing(t(35),edge(t(35)))
        swing(t(51),lower(t(51)))
        swing(t(66),edge(t(66)),high+' 3')
        swing(t(84),lower(t(84)),low+' 3')
      }
      line(start-2,contracting || kind === 'triangle' ? 81 : 86,edge)
      line(start-2,contracting || kind === 'triangle' ? 81 : 86,lower)
      break
    }
  }
  swing(76,0)
  return {points, guides, landmarks, projection, edge}
}

// Add small intraleg fluctuations while retaining the exact pivots used
// by the numerical table. Intermediate values stay inside each leg.
function roughen(points, r, v, guides) {
  const result = [points[0]]
  const level = ([[x1,y1],[x2,y2]],x) => y1+(y2-y1)*(x-x1)/(x2-x1)
  const paired = guides.length===2 && guides[0][0][0]===guides[1][0][0]
  for (let j=1; j<points.length; j++) {
    const [a,p] = points[j-1], [b,q] = points[j]
    const count = Math.floor((b-a)/[1.57,1.2,2,1.38][v])
    for (let h=1; h<count; h++) {
      const f = h/count
      const zig = Math.sin(f*Math.PI)**.55 * (h%2 ? 1 : -1)
      const x = a+f*(b-a)
      const noise = x>96 ? 0 : zig * r(.17,1) * (v===3 ? 4.8 : 3.55)
      let y = Math.min(Math.max(p,q)-.1, Math.max(Math.min(p,q)+.1,p+(q-p)*f + noise))
      if (paired && x>guides[0][0][0]+2 && x<76) {
        y = Math.min(level(guides[0],x)-.6,Math.max(level(guides[1],x)+.6,y))
      }
      result.push([x, y])
    }
    result.push(points[j])
  }
  return result
}

function chartReading(kind, vals, level, flip) {
  const [a,b,c,d] = vals
  const dist = (x,y) => price(Math.abs(x-y))
  switch (kind) {
    case 'shoulders': return 'The head extends '+dist(b,c)+' beyond the right shoulder. The neckline reaches '+price(level)+' at the test.'
    case 'double': return a===b ? 'Both swings turn at '+price(a)+'.' : 'The two '+(flip?'peaks':'lows')+' are just '+dist(a,b)+' apart.'
    case 'triple': return 'The three '+(flip?'peaks':'lows')+' cluster within '+dist(Math.max(a,b,c),Math.min(a,b,c))+' of one another.'
    case 'flag': return 'The last marked '+(flip?'high':'low')+' gives back '+dist(a,d)+' from the end of the pole.'
    case 'pennant':
    case 'symmetry':
    case 'wedge': return 'The distance between the first two marked swings is '+dist(a,b)+'. For the next marked pair it shrinks to '+dist(c,d)+'.'
    case 'triangle': return (flip?'Rebound highs fall':'Pullback lows rise')+' by '+dist(b,d)+' against a fixed '+(flip?'floor':'ceiling')+'.'
    case 'rectangle': return 'The range spans '+dist(a,b)+' between '+price(Math.min(a,b))+' and '+price(Math.max(a,b))+'.'
    case 'round': return 'The recovery from '+price(b)+' to the left rim covers '+dist(a,b)+'.'
    case 'cup': return 'The handle gives back '+dist(a,c)+' of the '+dist(a,b)+' rise from the base.'
    case 'broad': return 'The third peak stands '+dist(c,a)+' above the first while the intervening lows fall.'
    case 'channel': return 'The first and third marked '+(flip?'lows':'highs')+' differ by '+dist(a,c)+' along the '+(flip?'falling':'rising')+' boundary.'
    case 'measure': return 'The first leg covers '+dist(a,b)+' before a correction of '+dist(b,c)+'.'
    default: throw new Error('Missing comparison for ' + kind)
  }
}

function chartStudy(sheet, i, r) {
  const v = Math.floor(i/4), ending = i%4
  const flip = sheet.bias === bearish || (sheet.bias === neutral && v%2===1)
  const sign = flip ? -1 : 1
  const {points, guides, landmarks, projection, edge} = shape(sheet.kind,v,r,flip)
  const ink = sheet.bias === neutral ? blue : flip ? red : green
  const dy = Math.max(0,edge(100))
  const tail = [
    [[81,12+dy],[84,8+dy],[89,20+dy],[93,17+dy],[100,r(28,34)+dy]],
    [[81,12+dy],[84,9+dy],[86,11+dy],[91,1+dy*.65],[100,26+dy]],
    [[81,12+dy],[87,4],[91,-9],[95,-5],[100,-r(21,30)]],
    [[81,6+dy],[87,-6],[91,3],[96,-4],[100,1.4]]
  ][ending]
  points.push(...tail)
  const origin = [92,34,215,59][v]+r(0,6)
  const step = [.11,.047,.24,.066][v] * r(.8,1.2)
  const val = p => n(origin + sign * p * step)
  const extent = [...points, ...guides.flat()].map(pt=>val(pt[1]))
  const min = Math.min(...extent), max = Math.max(...extent)
  const map = ([x,y]) => [n(14+x*2.92), n(144 - 128*(val(y)-min)/(max-min))]
  const coords = roughen(points,r,v,guides).map(map)
  const d = path(coords)
  const uid = 'pattern-'+sheet.id+'-'+i
  let svg = '<defs><linearGradient id="'+uid+'" x1="0" x2="0" y1="0" y2="1">'
    +'<stop stop-color="'+ink+'" stop-opacity=".25"/><stop offset="1" stop-color="'+ink+'" stop-opacity="0"/></linearGradient></defs>'
  svg += '<path d="'+d+'V154H14Z" fill="url(#'+uid+')"/>'
  for (const guide of guides) {
    svg += '<path d="'+path(guide.map(map))+'" stroke="#b0c8e5" stroke-opacity=".7" stroke-width="1.3" stroke-dasharray="4 4" stroke-linecap="round" fill="none"/>'
  }
  svg += '<path d="'+d+'" stroke="'+ink+'" stroke-width="5" opacity=".085" stroke-linejoin="round" fill="none"/>'
  svg += '<path class="trace" pathLength="1" d="'+d+'" stroke="'+ink+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none"/>'
  for (const [,pt] of landmarks) {
    const [x,y] = map(pt)
    svg += '<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="#101721" stroke="'+ink+'" stroke-width="1.9"/>'
  }
  const [x,y] = coords.at(-1)
  const [a,b] = coords.at(-2)
  const angle = n(Math.atan2(y-b,x-a)*180/Math.PI)
  svg += '<path d="M-6 -5L0 0L-6 5" fill="none" stroke="'+ink+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" transform="translate('+x+' '+y+') rotate('+angle+')"/>'
  const side = flip ? 'below' : 'above', back = flip ? 'above' : 'below'
  const level = price(val(0)), final = price(val(tail.at(-1)[1]))
  const label = ['Balanced', 'Extended', 'Compact', 'Uneven'][v] + ' · ' + [
    flip ? 'Breakdown' : 'Breakout', 'Retest', 'Failed break', 'Whipsaw'
  ][ending]
  let note = [
    'After moving '+side+' '+level+', price holds through two small pullbacks and finishes at '+final+'.',
    'Price crosses '+level+', pulls back to '+price(val(tail[3][1]))+', then heads '+(flip?'lower':'higher')+' again to '+final+'.',
    'The first push reaches '+price(val(tail[0][1]))+' but quickly reverses. By '+final+', price is back '+back+' the original test level of '+level+'.',
    'Price moves back and forth across '+level+' several times. The last print of '+final+' sits close to the original test despite the intervening swings.'
  ][ending]
  const numbers = landmarks.map(([name,pt])=>[name,pt[1]])
  note = chartReading(sheet.kind,numbers.map(([,p])=>val(p)),val(0),flip)+' '+note
  if (projection !== null) {
    // Calculate the displayed projection from the same rounded prices as the table.
    const target = n(val(numbers[1][1])-val(numbers[0][1])+val(numbers[2][1]))
    note += ' Extending the first leg from the correction gives '+price(target)+' as a comparison.'
    numbers.push(['Equal legs',(target-origin)/(step*sign)])
  } else numbers.push(['Test level',0])
  numbers.push(['Last',tail.at(-1)[1]])
  return {
    svg: figure(svg,sheet.title+' · '+label), label, note, columns: ['Landmark','Price','vs. test'],
    rows: numbers.map(([name,p])=>{
      const diff = n(val(p)-val(0))
      return [name,price(val(p)),(diff>0?'+':'')+price(diff)]
    })
  }
}

export function study(sheet, i=0) {
  const r = noise(sheet.id, i)
  return sheet.topic === 'Candlesticks' ? candleStudy(sheet,i,r) : chartStudy(sheet,i,r)
}
