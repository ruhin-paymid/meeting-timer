// Time Zone Meeting Tracker JavaScript
const { DateTime } = luxon;

class TimeZoneTracker {
    constructor() {
        this.elements = {
            myTime: document.getElementById('my-time'),
            meetingTime: document.getElementById('meeting-time'),
            myTimezone: document.getElementById('my-timezone'),
            clientTimezone: document.getElementById('client-timezone'),
            myTimeDisplay: document.getElementById('my-time-display'),
            clientTimeDisplay: document.getElementById('client-time-display'),
            timeDifference: document.getElementById('time-difference'),
            meetingDate: document.getElementById('meeting-date'),
            meetingStatus: document.getElementById('meeting-status'),
            setCurrentTimeBtn: document.getElementById('set-current-time'),
            resetTimesBtn: document.getElementById('reset-times'),
            // Clock elements
            myHourHand: document.getElementById('my-hour-hand'),
            myMinuteHand: document.getElementById('my-minute-hand'),
            mySecondHand: document.getElementById('my-second-hand'),
            clientHourHand: document.getElementById('client-hour-hand'),
            clientMinuteHand: document.getElementById('client-minute-hand'),
            clientSecondHand: document.getElementById('client-second-hand')
        };
        
        // Track which field was last updated to avoid infinite loops
        this.lastUpdatedField = null;
        
        this.init();
    }
    
    init() {
        // Set default time to current time
        this.setCurrentTime();
        
        // Add event listeners
        this.elements.myTime.addEventListener('change', () => {
            this.lastUpdatedField = 'myTime';
            this.updateTimes();
        });
        this.elements.meetingTime.addEventListener('change', () => {
            this.lastUpdatedField = 'meetingTime';
            this.updateTimesFromMeeting();
        });
        this.elements.myTimezone.addEventListener('change', () => {
            this.updateTimes();
            this.updateTimesFromMeeting();
            this.updateCurrentTimeClocks();
        });
        this.elements.clientTimezone.addEventListener('change', () => {
            // Update default meeting time when client timezone changes
            if (!this.elements.meetingTime.value) {
                this.setDefaultMeetingTime();
            }
            this.updateTimes();
            this.updateTimesFromMeeting();
            this.updateCurrentTimeClocks();
        });
        this.elements.setCurrentTimeBtn.addEventListener('click', () => this.setCurrentTime());
        this.elements.resetTimesBtn.addEventListener('click', () => this.resetTimes());
        
        // Set default meeting time
        this.setDefaultMeetingTime();
        
        // Initial update
        this.updateTimes();
        
        // Initial clock update with current time
        this.updateCurrentTimeClocks();
        
        // Update current times more frequently for smooth second hand movement
        setInterval(() => this.updateCurrentTimes(), 100); // 100ms for smoother animation
    }
    
    setCurrentTime() {
        const now = DateTime.now();
        const myTimezone = this.elements.myTimezone.value;
        const clientTimezone = this.elements.clientTimezone.value;
        
        // Set my time in my timezone
        const myDateTime = now.setZone(myTimezone);
        const localDateTime = myDateTime.toFormat("yyyy-MM-dd'T'HH:mm");
        this.elements.myTime.value = localDateTime;
        
        // Set meeting time in client timezone
        const clientDateTime = now.setZone(clientTimezone);
        const meetingDateTime = clientDateTime.toFormat("yyyy-MM-dd'T'HH:mm");
        this.elements.meetingTime.value = meetingDateTime;
        
        this.updateTimes();
    }
    
    setDefaultMeetingTime() {
        const now = DateTime.now();
        const clientTimezone = this.elements.clientTimezone.value;
        
        // Set meeting time to current time in client timezone
        const clientDateTime = now.setZone(clientTimezone);
        const meetingDateTime = clientDateTime.toFormat("yyyy-MM-dd'T'HH:mm");
        this.elements.meetingTime.value = meetingDateTime;
    }
    
    resetTimes() {
        this.elements.myTime.value = '';
        this.elements.meetingTime.value = '';
        this.elements.myTimeDisplay.textContent = '--:--';
        this.elements.clientTimeDisplay.textContent = '--:--';
        this.elements.timeDifference.textContent = 'Time Difference: --';
        this.elements.meetingDate.textContent = 'Date: --';
        this.elements.meetingStatus.textContent = 'Select a time to start';
        this.elements.meetingStatus.className = 'status-indicator';
        this.lastUpdatedField = null;
        
        // Reset clocks and show current time
        this.resetClocks();
        this.updateCurrentTimeClocks();
        
        // Set default meeting time after reset
        this.setDefaultMeetingTime();
    }
    
    updateTimesFromMeeting() {
        const meetingTimeValue = this.elements.meetingTime.value;
        const myTimezone = this.elements.myTimezone.value;
        const clientTimezone = this.elements.clientTimezone.value;
        
        if (!meetingTimeValue || this.lastUpdatedField === 'myTime') {
            return; // Avoid infinite loop
        }
        
        try {
            // Create DateTime object from meeting time in client timezone
            const meetingDateTime = DateTime.fromISO(meetingTimeValue, { zone: clientTimezone });
            
            if (!meetingDateTime.isValid) {
                console.error('Invalid meeting date/time:', meetingDateTime.invalidReason);
                return;
            }
            
            // Convert to user's timezone
            const myDateTime = meetingDateTime.setZone(myTimezone);
            
            // Update my time input (temporarily disable the event to avoid loop)
            this.lastUpdatedField = 'meetingTime';
            this.elements.myTime.value = myDateTime.toFormat("yyyy-MM-dd'T'HH:mm");
            
            // Update displays
            this.updateTimeDisplays(myDateTime, meetingDateTime);
            this.updateTimeDifference(myDateTime, meetingDateTime);
            this.updateMeetingInfo(meetingDateTime);
            this.updateMeetingStatus(myDateTime, meetingDateTime);
            
            // Update clocks
            this.updateClock(myDateTime, 'my');
            this.updateClock(meetingDateTime, 'client');
            
        } catch (error) {
            console.error('Error updating times from meeting:', error);
        }
    }
    
    resetClocks() {
        // Reset all clock hands to 12 o'clock position
        const hands = [
            this.elements.myHourHand,
            this.elements.myMinuteHand,
            this.elements.mySecondHand,
            this.elements.clientHourHand,
            this.elements.clientMinuteHand,
            this.elements.clientSecondHand
        ];
        
        hands.forEach(hand => {
            if (hand) {
                hand.style.transform = 'rotate(0deg)';
            }
        });
    }
    
    updateTimes() {
        const myTimeValue = this.elements.myTime.value;
        const myTimezone = this.elements.myTimezone.value;
        const clientTimezone = this.elements.clientTimezone.value;
        
        if (!myTimeValue) {
            this.resetTimes();
            // Still show current time on clocks even when no meeting time is set
            this.updateCurrentTimeClocks();
            return;
        }
        
        if (this.lastUpdatedField === 'meetingTime') {
            return; // Avoid infinite loop when meeting time was updated
        }
        
        try {
            // Create DateTime object from user input in their timezone
            const myDateTime = DateTime.fromISO(myTimeValue, { zone: myTimezone });
            
            if (!myDateTime.isValid) {
                console.error('Invalid date/time:', myDateTime.invalidReason);
                return;
            }
            
            // Convert to client's timezone
            const clientDateTime = myDateTime.setZone(clientTimezone);
            
            // Update displays
            this.updateTimeDisplays(myDateTime, clientDateTime);
            this.updateTimeDifference(myDateTime, clientDateTime);
            this.updateMeetingInfo(clientDateTime);
            this.updateMeetingStatus(myDateTime, clientDateTime);
            
            // Update meeting time field if it was updated from my time
            if (this.lastUpdatedField === 'myTime') {
                this.elements.meetingTime.value = clientDateTime.toFormat("yyyy-MM-dd'T'HH:mm");
            }
            
            // Update clocks
            this.updateClock(myDateTime, 'my');
            this.updateClock(clientDateTime, 'client');
            
        } catch (error) {
            console.error('Error updating times:', error);
        }
    }
    
    updateTimeDisplays(myDateTime, clientDateTime) {
        // Format times for display
        const myTimeStr = myDateTime.toFormat('HH:mm');
        const clientTimeStr = clientDateTime.toFormat('HH:mm');
        
        this.elements.myTimeDisplay.textContent = myTimeStr;
        this.elements.clientTimeDisplay.textContent = clientTimeStr;
    }
    
    updateTimeDifference(myDateTime, clientDateTime) {
        // Calculate time difference in hours
        const myOffset = myDateTime.offset;
        const clientOffset = clientDateTime.offset;
        const diffMinutes = myOffset - clientOffset;
        const diffHours = diffMinutes / 60;
        
        let differenceText = '';
        if (diffHours === 0) {
            differenceText = 'Same time zone';
        } else if (diffHours > 0) {
            const hours = Math.floor(Math.abs(diffHours));
            const minutes = Math.abs(diffMinutes) % 60;
            if (minutes === 0) {
                differenceText = `You are ${hours}h ahead`;
            } else {
                differenceText = `You are ${hours}h ${minutes}m ahead`;
            }
        } else {
            const hours = Math.floor(Math.abs(diffHours));
            const minutes = Math.abs(diffMinutes) % 60;
            if (minutes === 0) {
                differenceText = `You are ${hours}h behind`;
            } else {
                differenceText = `You are ${hours}h ${minutes}m behind`;
            }
        }
        
        this.elements.timeDifference.textContent = `Time Difference: ${differenceText}`;
    }
    
    updateMeetingInfo(clientDateTime) {
        // Update meeting date
        const dateStr = clientDateTime.toFormat('EEEE, MMMM dd, yyyy');
        this.elements.meetingDate.textContent = `Date: ${dateStr}`;
    }
    
    updateMeetingStatus(myDateTime, clientDateTime) {
        const now = DateTime.now();
        const myNow = now.setZone(this.elements.myTimezone.value);
        const clientNow = now.setZone(this.elements.clientTimezone.value);
        
        // Check if the meeting is today, in the past, or future
        const isToday = myDateTime.hasSame(myNow, 'day');
        const isPast = myDateTime < myNow;
        const isFuture = myDateTime > myNow;
        
        let statusText = '';
        let statusClass = 'status-indicator';
        
        if (isPast) {
            statusText = '⏰ Meeting time has passed';
            statusClass += ' past';
        } else if (isToday) {
            const minutesUntil = Math.round(myDateTime.diff(myNow, 'minutes').minutes);
            if (minutesUntil <= 0) {
                statusText = '🎯 Meeting is now!';
                statusClass += ' active';
            } else if (minutesUntil <= 60) {
                statusText = `⏳ Meeting in ${minutesUntil} minutes`;
                statusClass += ' soon';
            } else {
                statusText = `📅 Meeting today`;
                statusClass += ' today';
            }
        } else {
            const daysUntil = Math.ceil(myDateTime.diff(myNow, 'days').days);
            statusText = `📅 Meeting in ${daysUntil} day${daysUntil > 1 ? 's' : ''}`;
            statusClass += ' future';
        }
        
        this.elements.meetingStatus.textContent = statusText;
        this.elements.meetingStatus.className = statusClass;
    }
    
    updateCurrentTimes() {
        // This method updates the current time displays every minute
        if (this.elements.myTime.value) {
            this.updateTimes();
        }
        
        // Always update clocks to show current time in respective timezones
        this.updateCurrentTimeClocks();
    }
    
    updateCurrentTimeClocks() {
        const myTimezone = this.elements.myTimezone.value;
        const clientTimezone = this.elements.clientTimezone.value;
        
        // Get current time in both timezones
        const now = DateTime.now();
        const myCurrentTime = now.setZone(myTimezone);
        const clientCurrentTime = now.setZone(clientTimezone);
        
        // Update clocks with current time
        this.updateClock(myCurrentTime, 'my');
        this.updateClock(clientCurrentTime, 'client');
    }
    
    updateClock(dateTime, clockType) {
        if (!dateTime || !dateTime.isValid) return;
        
        const hours = dateTime.hour;
        const minutes = dateTime.minute;
        const seconds = dateTime.second;
        const milliseconds = dateTime.millisecond;
        
        // Calculate angles (360 degrees = full rotation)
        // Include milliseconds for smooth second hand movement
        const secondAngle = (seconds + milliseconds / 1000) * 6; // 360 / 60 = 6 degrees per second
        const minuteAngle = minutes * 6 + (seconds + milliseconds / 1000) * 0.1; // 6 degrees per minute + smooth seconds
        const hourAngle = (hours % 12) * 30 + minutes * 0.5; // 30 degrees per hour + smooth minutes
        
        // Get the appropriate hand elements
        const hourHand = this.elements[`${clockType}HourHand`];
        const minuteHand = this.elements[`${clockType}MinuteHand`];
        const secondHand = this.elements[`${clockType}SecondHand`];
        
        // Update hand positions
        if (hourHand) {
            hourHand.style.transform = `rotate(${hourAngle}deg)`;
        }
        if (minuteHand) {
            minuteHand.style.transform = `rotate(${minuteAngle}deg)`;
        }
        if (secondHand) {
            secondHand.style.transform = `rotate(${secondAngle}deg)`;
        }
    }
    
    // Utility method to get timezone display name
    getTimezoneDisplayName(timezone) {
        try {
            const now = DateTime.now().setZone(timezone);
            const offsetStr = now.toFormat('ZZ');
            return `${timezone.split('/').pop().replace('_', ' ')} (GMT${offsetStr})`;
        } catch {
            return timezone;
        }
    }
}

// Additional utility functions
function formatTimeZoneOffset(minutes) {
    const hours = Math.floor(Math.abs(minutes) / 60);
    const mins = Math.abs(minutes) % 60;
    const sign = minutes >= 0 ? '+' : '-';
    
    if (mins === 0) {
        return `GMT${sign}${hours}`;
    } else {
        return `GMT${sign}${hours}:${mins.toString().padStart(2, '0')}`;
    }
}

function getBusinessHoursWarning(dateTime, timezone) {
    const hour = dateTime.hour;
    const dayOfWeek = dateTime.weekday; // 1 = Monday, 7 = Sunday
    
    // Check if it's weekend
    if (dayOfWeek === 6 || dayOfWeek === 7) {
        return '⚠️ Weekend - Consider rescheduling';
    }
    
    // Check business hours (9 AM to 6 PM)
    if (hour < 9 || hour >= 18) {
        return '⚠️ Outside business hours';
    }
    
    return null;
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if Luxon is loaded
    if (typeof luxon === 'undefined') {
        console.error('Luxon library not loaded. Please check your internet connection.');
        document.body.innerHTML = `
            <div style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Arial, sans-serif;">
                <div style="text-align: center; padding: 20px; background: white; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                    <h2>⚠️ Error Loading Application</h2>
                    <p>Unable to load the Luxon time library. Please check your internet connection and refresh the page.</p>
                </div>
            </div>
        `;
        return;
    }
    
    // Initialize the time zone tracker
    new TimeZoneTracker();
    
    // Add some helpful console messages
    console.log('🕐 Time Zone Meeting Tracker initialized');
    console.log('📍 Available timezones:', Intl.supportedValuesOf('timeZone'));
});

// Add keyboard shortcuts
document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + T to set current time
    if ((event.ctrlKey || event.metaKey) && event.key === 't') {
        event.preventDefault();
        document.getElementById('set-current-time').click();
    }
    
    // Ctrl/Cmd + R to reset (prevent default browser refresh)
    if ((event.ctrlKey || event.metaKey) && event.key === 'r' && event.shiftKey) {
        event.preventDefault();
        document.getElementById('reset-times').click();
    }
});

// Add some CSS for additional status indicators
const additionalStyles = `
    .status-indicator.past { color: #dc3545; }
    .status-indicator.active { color: #28a745; animation: pulse 1s infinite; }
    .status-indicator.soon { color: #ffc107; }
    .status-indicator.today { color: #17a2b8; }
    .status-indicator.future { color: #6c757d; }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
