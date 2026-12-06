import React, {useState} from 'react';
import '../styles/ScheduleLookupPage.css';

function ScheduleLookupPage(props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [drawLevelFilter, setDrawLevelFilter] = useState('all');
    const [sortOption, setSortOption] = useState('time-asc');

    function getZoneLabel(zoneId) {
        const zone = props.zones.find(function (item) {
            return item.id === zoneId;
        });

        return zone ? zone.label : 'Unassigned';
    }

    function formatHour(hour) {
        return String(hour).padStart(2, '0') + ':00';
    }

    const filteredBookings = props.bookings.filter(function (booking) {
        const drawLevel = booking.drawLevel || 'Not Set';
        const matchesSearch =
            booking.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            drawLevel.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus =
            statusFilter === 'all' || booking.status === statusFilter;

        const matchesDrawLevel =
            drawLevelFilter === 'all' || drawLevel === drawLevelFilter;

        return matchesSearch && matchesStatus && matchesDrawLevel;
    })
    .sort(function (a, b) {
        if (sortOption === 'status') {
            const statusComparison = a.status.localeCompare(b.status);
            return statusComparison || a.startHour - b.startHour;
        }

        const timeDifference = a.startHour - b.startHour;

        return sortOption === 'time-desc'
            ? -timeDifference
            : timeDifference;
    });

    return (
        <main className="schedule-page">
            <header className="schedule-header">
                <div>
                    <h1>Schedule Lookup</h1>
                    <p className="schedule-subtitle">
                        {props.event.title} · {props.event.eventDate}
                    </p>
                </div>
            </header>

            <section className="schedule-controls" aria-label="Schedule filters">
                <div className="schedule-sort-filter">
                    <label htmlFor="schedule-sort">Sort By</label>
                    <select
                        id="schedule-sort"
                        value={sortOption}
                        onChange={function (event) {
                            setSortOption(event.target.value);
                        }}
                    >
                        <option value="time-asc">Time: Earliest First</option>
                        <option value="time-desc">Time: Latest First</option>
                        <option value="status">Status (A to Z)</option>
                    </select>
                </div>

                <div className="schedule-search">
                    <label htmlFor="schedule-search">Search Bookings</label>
                    <input
                        id="schedule-search"
                        type="search"
                        value={searchQuery}
                        placeholder="Search title or category"
                        onChange={function (event) {
                            setSearchQuery(event.target.value);
                        }}
                    />
                </div>

                <div className="schedule-status-filter">
                    <label htmlFor="status-filter">Status</label>
                    <select
                        id="status-filter"
                        value={statusFilter}
                        onChange={function (event) {
                            setStatusFilter(event.target.value);
                        }}
                    >
                        <option value="all">All Statuses</option>
                        <option value="assigned">Assigned</option>
                        <option value="pending">Pending</option>
                        <option value="conflict">Conflict</option>
                    </select>
                </div>

                <div className="schedule-draw-level-filter">
                    <label htmlFor="draw-level-filter">Draw Level</label>
                    <select
                        id="draw-level-filter"
                        value={drawLevelFilter}
                        onChange={function (event) {
                            setDrawLevelFilter(event.target.value);
                        }}
                    >
                        <option value="all">All Draw Levels</option>
                        <option value="Anchor">Anchor</option>
                        <option value="Standard">Standard</option>
                        <option value="Quiet">Quiet</option>
                    </select>
                </div>
            </section>

            <section className="schedule-list" aria-label="Booking Schedule">
                {filteredBookings.length === 0 ? (
                    <div className="schedule-empty">
                        <h2>No bookings found</h2>
                        <p>Try looking for others or changing the search filter.</p>
                    </div>
                ) : (
                  <div className="schedule-table">
                    <div className="schedule-table-header">
                        <span>Booking</span>
                        <span>Draw Level</span>
                        <span>Zone</span>
                        <span>Time</span>
                        <span>Status</span>
                        <span>Actions</span>
                    </div>

                    {filteredBookings.map(function (booking) {
                        return (
                            <article
                                className="schedule-row"
                                key={booking.id}
                            >
                                <div className="schedule-row-booking">
                                    <strong>{booking.title}</strong>
                                    <span>{booking.category}</span>
                                </div>

                                <div>
                                    <span className={'schedule-draw-level schedule-draw-level--' + (booking.drawLevel || 'not-set').toLowerCase()}>
                                        {booking.drawLevel || 'Not set'}
                                    </span>
                                </div>

                                <div>{getZoneLabel(booking.zoneId)}</div>
                                
                                <div>
                                    {formatHour(booking.startHour)}
                                    {' - '}
                                    {formatHour(booking.endHour)}
                                </div>

                                <div>
                                    <span className={'schedule-status schedule-status--' + booking.status}>
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="schedule-row-actions">
                                    <button
                                        type="button"
                                        onClick={function() {
                                            props.onJumpToMap(booking.startHour)
                                        }}
                                    >
                                        Jump to hour
                                    </button>

                                    <button
                                        type="button"
                                        onClick={function() {
                                            props.onDeleteBooking(booking.id);
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                    </div>
                )}
            </section>
        </main>
    )
}

export default ScheduleLookupPage;