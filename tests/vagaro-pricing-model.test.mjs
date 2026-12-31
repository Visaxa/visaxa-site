import assert from "node:assert/strict"
import test from "node:test"

const money = (value) => Math.round((value + Number.EPSILON) * 100) / 100

const subscription = (calendars, promotional = false) =>
  money((promotional ? 23.99 : 30) + Math.min(Math.max(calendars - 1, 0), 6) * 10)

const processing = ({ volume, transactions, onlineShare = 0.2 }) => {
  if (volume === 4000) throw new Error("official tier boundary is unstated")
  const onlineVolume = volume * onlineShare
  const inPersonVolume = volume - onlineVolume
  const onlineTransactions = transactions * onlineShare
  const inPersonTransactions = transactions - onlineTransactions
  const large = volume > 4000
  const inPersonRate = large ? 0.0229 : 0.026
  const inPersonFixed = large ? 0.19 : 0.1
  const inPerson = inPersonVolume * inPersonRate + inPersonTransactions * inPersonFixed
  const online = onlineVolume * 0.035 + onlineTransactions * 0.19
  const cardPresentFanf = 2
  const cardNotPresentFanf =
    onlineVolume < 200
      ? 0
      : onlineVolume < 1250
        ? onlineVolume * 0.0015
        : onlineVolume < 4000
          ? 7
          : onlineVolume < 8000
            ? 9
            : 15
  return money(
    inPerson +
      online +
      cardPresentFanf +
      cardNotPresentFanf +
      1.25 +
      (large ? 10 : 0),
  )
}

test("Vagaro calendar pricing caps after seven paid licenses", () => {
  assert.equal(subscription(1), 30)
  assert.equal(subscription(3), 50)
  assert.equal(subscription(6), 80)
  assert.equal(subscription(7), 90)
  assert.equal(subscription(8), 90)
  assert.equal(subscription(10), 90)
  assert.equal(subscription(8, true), 83.99)
})

test("Vagaro selected configurations reproduce article totals", () => {
  const solo = subscription(1) + 10 + 20
  const threeStaff = subscription(3) + 10 + 30 + 10 + (34 + 5 * 3)
  const eightStaff = subscription(8) + 10 + 30 + 10 + (34 + 5 * 8) + 10

  assert.equal(solo, 60)
  assert.equal(threeStaff, 149)
  assert.equal(eightStaff, 224)
  assert.equal(money(subscription(1, true) + 30), 53.99)
  assert.equal(money(subscription(3, true) + 99), 142.99)
  assert.equal(money(subscription(8, true) + 134), 217.99)
})

test("Vagaro processing scenarios reproduce disclosed line items", () => {
  assert.equal(processing({ volume: 3000, transactions: 50 }), 93.45)
  assert.equal(processing({ volume: 9000, transactions: 120 }), 270.93)
  assert.equal(processing({ volume: 24000, transactions: 300 }), 686.93)
  assert.equal(money(60 + 93.45), 153.45)
  assert.equal(money(149 + 270.93), 419.93)
  assert.equal(money(224 + 686.93), 910.93)
})

test("exactly $4,000 remains outside the modeled tier rule", () => {
  assert.throws(
    () => processing({ volume: 4000, transactions: 50 }),
    /unstated/,
  )
})
