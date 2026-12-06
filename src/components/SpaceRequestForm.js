import React, {useState} from 'react';
import '../styles/SpaceRequestForm.css';

function SpaceRequestForm(props) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [startHour, setStartHour] = useState(props.activeEvent.startHour);
    const [endHour, setEndHour] = useState(props.activeEvent.startHour);
    const [notes, setNotes] = useState('');

    const [requirements, setRequirements] = useState([]);
    const [spreadTag, setSpreadTag] = useState('');
    const [drawLevel, setDrawLevel] = useState('');

    const [errors, setErrors] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const availableRequirements = [
        'hasPower',
        'wideAisle',
    ];

    const availableSpreadTags = [
        'Quiet',
        'Loud',
        'HighQueue',
    ];

    function toggleRequirement(requirement) {
        setRequirements(function (currentRequirements) {
            if (currentRequirements.includes(requirement)) {
                return currentRequirements.filter(function (item) {
                    return item !== requirement;
                });
            }

            return [...currentRequirements, requirement];
        });
    }

    function validateForm() {
        const nextErrors = {};

        if (title.trim() === '') {
            nextErrors.title = 'Booking title is required.';
        } else {
            const existingBookings = props.existingBookings || [];
            const duplicateTitle = existingBookings.some(function (booking) {
                return booking.title.trim().toLowerCase() === title.trim().toLowerCase();
            });

            if (duplicateTitle) {
                nextErrors.title = 'A booking with this title already exists.';
            }
        }

        if (category.trim() === '') {
            nextErrors.category = 'Category is required.';
        }

        if (endHour <= startHour) {
            nextErrors.time = 'End hour must be later than start hour.';
        } else if (endHour > props.activeEvent.endHour) {
            nextErrors.endHour = 'End hour must be within event hours.';
        }

        if (
            startHour < props.activeEvent.startHour ||
            startHour >= props.activeEvent.endHour
        ) {
            nextErrors.startHour = 'Start hour must be within event hours.';
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSuccessMessage('');

        if (!validateForm()) {
            return;
        }

        const newBooking = {
            id: 'booking-' + Date.now(),
            eventId: props.activeEvent.id,
            zoneId: null,
            userId: 'current-user',
            title: title,
            category: category,
            requires: requirements,
            spreadTag: spreadTag || null,
            drawLevel: drawLevel,
            startHour: Number(startHour),
            endHour: Number(endHour),
            status: 'pending',
            notes: notes,
        };

        props.onAddBooking(newBooking);

        setTitle('');
        setCategory('');
        setStartHour(props.activeEvent.startHour);
        setEndHour(props.activeEvent.startHour);
        setNotes('');
        setRequirements([]);
        setSpreadTag('');
        setDrawLevel('');
        setErrors({});
        setSuccessMessage('Space request submitted successfully.');
    }

    return (
        <form className='space-request-form' onSubmit={handleSubmit} noValidate>
            <h1>Submit Space Request</h1>
            
            {successMessage !== '' && (
                <p className="space-request-form-success" role="status">
                    {successMessage}
                </p>
            )}

            <div className='space-request-form-field'>
                <label htmlFor='booking-title'>Booking title</label>
                <input
                    id="booking-title"
                    type="text"
                    value={title}
                    onChange={function (event) {
                        setTitle(event.target.value);
                    }}
                    aria-invalid={Boolean(errors.title)}
                />
                {errors.title && (
                    <p className='space-request-form-error'>
                        {errors.title}
                    </p>
                )}
            </div>

            <div className='space-request-form-field'>
                <label htmlFor='booking-category'>Category</label>
                <input
                    id="booking-category"
                    type="text"
                    value={category}
                    onChange={function (event) {
                        setCategory(event.target.value);
                    }}
                    aria-invalid={Boolean(errors.category)}
                />
                {errors.category && (
                    <p className="space-request-form-error">
                        {errors.category}
                    </p>
                )}
            </div>

            <fieldset className="space-request-form-field">
                <legend>Requirements</legend>

                {availableRequirements.map(function (requirement) {
                    return (
                        <label key={requirement}>
                            <input
                                type="checkbox"
                                checked={requirements.includes(requirement)}
                                onChange={function () {
                                    toggleRequirement(requirement);
                                }}
                            />
                            {requirement}
                        </label>
                    );
                })}
            </fieldset>

            <div className='space-request-form-field'>
                <label htmlFor='spread-tag'>Spread tag</label>
                <select
                    id="spread-tag"
                    value={spreadTag}
                    onChange={function (event) {
                        setSpreadTag(event.target.value);
                    }}
                >
                    <option value="">None</option>

                    {availableSpreadTags.map(function (tag) {
                        return (
                            <option value={tag} key={tag}>
                                {tag}
                            </option>
                        );
                    })}
                </select>
            </div>

            <div className='space-request-form-field'>
                <label htmlFor='draw-level'>Draw Level</label>
                <select
                    id="draw-level"
                    value={drawLevel}
                    onChange={function (event) {
                        setDrawLevel(event.target.value);
                    }}
                >
                    <option value="">Select draw level</option>
                    <option value="Anchor">Anchor</option>
                    <option value="Standard">Standard</option>
                    <option value="Quiet">Quiet</option>
                </select>
            </div>

            <div className="space-request-form-field">
                <label htmlFor='start-hour'>Start Hour</label>
                <input
                    id="start-hour"
                    type="number"
                    min={props.activeEvent.startHour}
                    max={props.activeEvent.endHour}
                    value={startHour}
                    onChange={function (event) {
                        setStartHour(event.target.value);
                    }}
                />
                {errors.startHour && (
                    <p className="space-request-form-error">
                        {errors.startHour}
                    </p>
                )}
            </div>

            <div className="space-request-form-field">
                <label htmlFor='end-hour'>End Hour</label>
                <input
                    id="end-hour"
                    type="number"
                    min={props.activeEvent.startHour}
                    max={props.activeEvent.endHour}
                    value={endHour}
                    onChange={function (event) {
                        setEndHour(event.target.value);
                    }}
                />
                {errors.endHour && (
                    <p className="space-request-form-error">
                        {errors.endHour}
                    </p>
                )}
            </div>
            {errors.time && (
                <p className="space-request-form-error">
                    {errors.time}
                </p>
            )}

            <div className='space-request-form-field'>
                <label htmlFor='booking-notes'>Notes</label>
                <textarea
                    id="booking-notes"
                    rows="4"
                    value={notes}
                    onChange={function (event) {
                        setNotes(event.target.value);
                    }}
                />
            </div>

            <button className="space-request-form-submit" type="submit">
                Submit Request
            </button>
        </form>
    )
}

export default SpaceRequestForm;