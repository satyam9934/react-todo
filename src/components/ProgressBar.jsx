
import React, { useState } from 'react'

const ProgressBar = () => {

    const [progress, setProgress] = useState(0)

    const handleChange = (e) => {
        const value = Number(e.target.value)

        setProgress(Math.min(100, Math.max(0, value)))
    }

    return (
        <div>
            <h1>Progress Bar</h1>

            <input
                type="number"
                min="0"
                max="100"
                value={progress}
                onChange={handleChange}
                placeholder="Enter percentage"
            />

            <h3>{progress}%</h3>

            <div style={{
                width: '300px',
                height: '20px',
                backgroundColor: '#ddd',
                borderRadius: '10px',
                overflow: 'hidden'
            }}>
                <div style={{
                    width: `${progress}%`,
                    height: '100%',
                    backgroundColor: 'green',
                    transition: 'width 0.3s ease'
                }}>
                </div>
            </div>
        </div>
    )
}

export default ProgressBar
