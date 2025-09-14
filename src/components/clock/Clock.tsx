import { useState, useEffect } from 'react';
import './Clock.css';


function Clock() {
    const [time, setTime] = useState({
        hours: new Date().getHours(),
        minutes: new Date().getMinutes(),
    })

    useEffect(() => {
        const timer = setInterval(() => {
                    setTime({
            hours: new Date().getHours(),
            minutes: new Date().getMinutes(),
        });
        }, 1000);

            return () => clearInterval(timer);

    }, []);
    return (
        <div className="clock">
            {time.hours} : {time.minutes < 10 ? '0' + time.minutes : time.minutes}
        </div>
    );
}

export default Clock