export function formatDateTime(
    dateInput: string | Date,
    outputFormat: string
): string {
    let date: Date;
    
    if (typeof dateInput === 'string') {
        // Check if the date is in DD/MM/YYYY format
        const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
        const match = dateInput.match(dateRegex);
        
        if (match) {
            // If it matches DD/MM/YYYY format, convert to YYYY-MM-DD for proper parsing
            const [_, day, month, year] = match;
            date = new Date(`${year}-${month}-${day}`);
        } else {
            // Try parsing as a regular date string
            date = new Date(dateInput);
        }
    } else {
        date = dateInput;
    }

    if (isNaN(date.getTime())) {
        throw new Error('Invalid date input');
    }

    const pad = (value: number, length: number = 2) => String(value).padStart(length, '0');

    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const yearFull = date.getFullYear().toString();
    const yearShort = yearFull.slice(-2);

    // 12-hour format handling
    let hours12 = date.getHours() % 12;
    hours12 = hours12 === 0 ? 12 : hours12; // Convert 0 to 12 for 12 AM
    const ampm = date.getHours() >= 12 ? 'PM' : 'AM';
    
    const hours = pad(date.getHours());
    const hours12Str = pad(hours12);
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());

    const monthNamesShort = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];
    const monthNamesLong = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];

    const dayNamesShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayNamesLong = [
        'Sunday', 'Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday', 'Saturday'
    ];

    // Sort replacements by pattern length (longest first)
    const replacements = [
        ['DDDD', dayNamesLong[date.getDay()]],
        ['DDD', dayNamesShort[date.getDay()]],
        ['MMMM', monthNamesLong[date.getMonth()]],
        ['MMM', monthNamesShort[date.getMonth()]],
        ['YYYY', yearFull],
        ['MM', month],
        ['YY', yearShort],
        ['DD', day],
        ['HH', hours],
        ['h', hours12Str],
        ['mm', minutes],
        ['ss', seconds],
        ['A', ampm],
    ] as const;

    let formatted = outputFormat;
    replacements.forEach(([token, value]) => {
        formatted = formatted.replace(token, value);
    });

    return formatted;
}