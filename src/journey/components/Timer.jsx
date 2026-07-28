import { useEffect, useRef, useState } from 'react'

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return (
    String(minutes).padStart(2, '0') +
    ':' +
    String(seconds).padStart(2, '0')
  )
}

function getTimerClass(secondsLeft) {
  if (secondsLeft <= 20) {
    return 'timer timer--critical'
  }

  if (secondsLeft <= 60) {
    return 'timer timer--warning'
  }

  return 'timer'
}

function Timer({ minutes, onTimeUp, isRunning }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60)
  const hasCalledTimeUp = useRef(false)
  const onTimeUpRef = useRef(onTimeUp)

  useEffect(() => {
    onTimeUpRef.current = onTimeUp
  }, [onTimeUp])

  useEffect(() => {
    if (!isRunning) {
      return
    }

    const intervalId = setInterval(() => {
      setSecondsLeft((previousSeconds) => {
        if (previousSeconds <= 0) {
          return 0
        }

        return previousSeconds - 1
      })
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning])

  useEffect(() => {
    if (secondsLeft === 0 && isRunning && !hasCalledTimeUp.current) {
      hasCalledTimeUp.current = true
      onTimeUpRef.current()
    }
  }, [secondsLeft, isRunning])

  return (
    <div className={getTimerClass(secondsLeft)}>
      <span className="timer-label">Checkpoint time</span>
      <span className="timer-value">{formatTime(secondsLeft)}</span>
    </div>
  )
}

export default Timer
