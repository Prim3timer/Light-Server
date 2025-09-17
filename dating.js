const {format, differenceInDays, intervalToDuration, eachDayOfInterval} = require('date-fns')

const {v4: uuid} = require('uuid')

const then = new Date(2025, 8, 2)

const now = new Date(2025, 8, 6)

const duration = differenceInDays(now, then)

const dateRange = eachDayOfInterval({
    startDate: new Date(2014, 8, 2),
    endDate: new Date(2014, 8, 20)
})

console.log({then: then.getDate()})
console.log({now: now.getDate()})

console.log(dateRange)

console.log({uuid: uuid()})


