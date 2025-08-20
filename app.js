const week = document.querySelector('.clock__week'),
	year = document.querySelector('.clock__year '),
	dateSpan = document.querySelector('.clock__date'),
	monthSpan = document.querySelector('.clock__month')

let date = new Date(),
	weekDate = date.getDay(),
	yearDate = date.getFullYear(),
	todaysDate = date.getDate(),
	todaysMonth = date.getMonth()

switch (todaysMonth) {
	case 0:
		todaysMonth = 'January'
		break
	case 1:
		todaysMonth = 'February'
		break
	case 2:
		todaysMonth = 'March'
		break
	case 3:
		todaysMonth = 'April'
		break
	case 4:
		todaysMonth = 'May'
		break
	case 5:
		todaysMonth = 'June'
		break
	case 6:
		todaysMonth = 'July'
		break
	case 7:
		todaysMonth = 'August'
		break
	case 8:
		todaysMonth = 'September'
		break
	case 9:
		todaysMonth = 'October'
		break
	case 10:
		todaysMonth = 'November'
		break
	case 11:
		todaysMonth = 'December'
		break
}

switch (weekDate) {
	case 1:
		weekDate = 'Monday'
		break
	case 2:
		weekDate = 'Tuesday'
		break
	case 3:
		weekDate = 'Wednesday'
		break
	case 4:
		weekDate = 'Thursday'
		break
	case 5:
		weekDate = 'Friday'
		break
	case 6:
		weekDate = 'Saturday'
		break
	case 0:
		weekDate = 'Sunday'
		break
	default:
		break
}

week.innerHTML = weekDate
year.innerHTML = yearDate
dateSpan.innerHTML = todaysDate
monthSpan.innerHTML = todaysMonth

function updateClock() {
	let currentTime = new Date()
	let hours = currentTime.getHours()
	let minutes = currentTime.getMinutes()
	let seconds = currentTime.getSeconds()
	minutes = (minutes < 10 ? '0' : '') + minutes
	seconds = (seconds < 10 ? '0' : '') + seconds

	let timeString = hours + ':' + minutes + ':' + seconds

	document.querySelector('.clock__time').textContent = timeString
}

setInterval(updateClock, 1000)
