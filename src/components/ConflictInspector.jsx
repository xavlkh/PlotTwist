import React from 'react';

function ConflictInspector(props) {
  if (props.conflicts.length === 0) {
    return (
      <section>
        <h2>Conflict Inspector</h2>
        <p>No conflicts at this hour.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Conflict Inspector</h2>

      <ul>
        {props.conflicts.map(function (conflict) {
          return (
            <li key={conflict.id}>
              <p>
                Type: {conflict.type}
              </p>

              <p>
                Severity: {conflict.severity}
              </p>

              <p>
                Reason: {conflict.message}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ConflictInspector;