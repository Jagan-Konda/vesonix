import { useState } from 'react'

import { v4 as uuid } from 'uuid'

import './index.css'



const CandidateTracker = function () {
    const [candidatesList, setCandidatesList] = useState([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [position, setPosition] = useState('')
    const [experience, setExperience] = useState('')
    const [status, setStatus] = useState('')

    const [showNameErr, setShowNameErr] = useState(false)
    const [showEmailErr, setShowEmailErr] = useState(false)
    const [showPositionErr, setShowPositionErr] = useState(false)
    const [showExperienceErr, setShowExperienceErr] = useState(false)
    const [showStatusErr, setShowStatusErr] = useState(false)

    const onSave = (e) => {
        if (name.length === 0) {
            setShowNameErr(true)
        }
        if (email.length === 0 || !email.includes('@', '.')) {
            setShowEmailErr(true)
        }
        if (position.length === 0) {
            setShowPositionErr(true)
        }
        if (experience.length === 0 || experience < 0) {
            setShowExperienceErr(true)
        }
        if (status.length === 0) {
            setShowStatusErr(true)
        } else {
            setCandidatesList(prevList => [...prevList, {
                id: uuid(),
                name,
                email,
                position,
                experience,
                status

            }])
            setName('')
            setEmail('')
            setPosition('')
            setExperience('')
            setStatus('')

        }
    }

    return (
        <div className="page">
            <h1>Candidate Tracker</h1>
            <p style={{ textAlign: "center", fontSize: "13px", color: "#666" }}>
                <strong>Note to candidate:</strong> This is a static HTML layout to guide your UI.
                Convert this into a React application and implement all required functionality.
            </p>

            {/* Filters Section */}
            <div class="filters">
                <div>
                    <label for="search">Search (Name / Position)</label><br />
                    <input id="search" type="text" placeholder="Type to search..." />
                </div>
                <div>
                    <label for="statusFilter">Status Filter</label><br />
                    <select id="statusFilter">
                        <option value="all">All Statuses</option>
                        <option value="Applied">Applied</option>
                        <option value="Screening">Screening</option>
                        <option value="Interviewed">Interviewed</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
            </div>

            {/* <!-- Summary Section --> */}
            <div class="summary">
                <h2 style={{ textAlign: "left", fontSize: "16px", marginTop: "0" }}>Summary</h2>
                <div class="summary-items">
                    <div class="summary-item">
                        <span class="summary-label">Total Candidates</span>
                        <span class="summary-value">3</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Applied</span>
                        <span class="summary-value">1</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Interviewed</span>
                        <span class="summary-value">1</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Selected</span>
                        <span class="summary-value">1</span>
                    </div>
                </div>
                <div class="hint">
                    In React, these values should be calculated dynamically based on the current candidate list.
                </div>
            </div>

            {/* <!-- Form Section --> */}
            <div class="form-section">
                <h2 style={{ textAlign: "left", fontSize: "16px", marginTop: "0" }}>Add / Edit Candidate</h2>
                <div class="form-grid">
                    <div>
                        <label htmlFor="name">Name *</label>
                        <input id="name" type="text" placeholder="Enter full name" onChange={e => setName(e.target.value)} value={name} />
                        {showNameErr && <p>*required</p>}
                        {/* <!-- In React, show validation error here if invalid --> */}
                    </div>
                    <div>
                        <label for="email">Email *</label>
                        <input id="email" type="email" placeholder="name@example.com" onChange={e => setEmail(e.target.value)} value={email} />
                        {showEmailErr && <p>*required</p>}
                    </div>
                    <div>
                        <label for="position">Position *</label>
                        <input id="position" type="text" placeholder="e.g., React Developer" onChange={e => setPosition(e.target.value)} value={position} />
                        {showPositionErr && <p>*required</p>}
                    </div>
                    <div>
                        <label for="experience">Experience (Years) *</label>
                        <input id="experience" type="number" min="0" step="0.5" placeholder="e.g., 2" onChange={e => setExperience(e.target.value)} value={experience} />
                        {showExperienceErr && <p>*required</p>}
                    </div>
                    <div>
                        <label for="status">Status *</label>
                        <select id="status" onChange={e => setStatus(e.target.value)} value={status} >
                            <option value="">Select status</option>
                            <option value="Applied">Applied</option>
                            <option value="Screening">Screening</option>
                            <option value="Interviewed">Interviewed</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                        {showStatusErr && <p>*required</p>}
                    </div>
                    <div></div>
                    <div class="button-row">
                        <button type="button" onClick={onSave}>Save</button>
                        <button type="button">Clear</button>
                    </div>
                </div>
                <div class="hint">
                    In React, connect these inputs to component state (controlled components),
                    perform validations on submit, and support both adding and editing candidates.
                </div>
            </div>

            {/* <!-- Table Section --> */}
            <h2 style={{ textAlign: "left", fonSize: "16px" }}>Candidate List</h2>
            <div class="hint">
                In React, rows must be generated dynamically from your candidates state.
                Clicking on headers like "Name" or "Experience" should trigger sorting.
            </div>
            <table>
                <thead>
                    <tr>
                        <th>
                            Name
                            <span class="sort-indicator">▲▼</span>
                        </th>
                        <th>Email</th>
                        <th>
                            Position
                            <span class="sort-indicator">▲▼</span>
                        </th>
                        <th>
                            Experience (Years)
                            <span class="sort-indicator">▲▼</span>
                        </th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {/* <!-- SAMPLE ROWS (these should come from React state in the final solution) --> */}
                    <ul>
                        {candidatesList.map(each => {
                            const { name, email, position, experience, status } = each

                            return (
                                <tr>
                                    <td>{name}</td>
                                    <td>{email}</td>
                                    <td>{position}</td>
                                    <td>{experience}</td>
                                    <td>
                                        <span class="status-pill status-applied">{status}</span>
                                    </td>
                                    <td class="actions">
                                        <button type="button" >Edit</button>
                                        <button type="button" >Delete</button>
                                    </td>
                                </tr>
                            )
                        })}
                    </ul>

                </tbody>
            </table>
        </div>
    )
}

export default CandidateTracker