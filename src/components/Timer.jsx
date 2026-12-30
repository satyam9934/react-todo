
import React, { useState, useEffect } from 'react'

const Timer = () => {

    const [time, setTime] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {

        let interval

        if (isRunning) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 1)
            }, 1000)
        }

        return () => clearInterval(interval)

    }, [isRunning])

    const handleStartTimer = () => {
        setIsRunning(true)
    }

    const handleStopTimer = () => {
        setIsRunning(false)
    }

    const handleResetTimer = () => {
        setIsRunning(false)
        setTime(0)
    }

    const hours = Math.floor(time / 3600)
    const minutes = Math.floor((time % 3600) / 60)
    const seconds = time % 60

    return (
        <div>
            <h1>Stopwatch</h1>

            <h2>
                {String(hours).padStart(2, '0')}:
                {String(minutes).padStart(2, '0')}:
                {String(seconds).padStart(2, '0')}
            </h2>

            <button onClick={handleStartTimer}>Start</button>
            <button onClick={handleStopTimer}>Stop</button>
            <button onClick={handleResetTimer}>Reset</button>
        </div>
    )
}

export default Timer
