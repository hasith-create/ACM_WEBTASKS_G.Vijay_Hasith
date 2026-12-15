function TaskCard({task,onDelete,onToggleStatus,onEdit}){
    return(
        <div className="task-card">
            <p><strong>Subject Name:</strong>{task.subject}</p>
            <h3>Topic to learn/revise:{task.topic}</h3>
            <p><strong>Goal for next day:</strong>{task.goal}</p>
            <p><strong>Status of completion:</strong> {task.status ? 'Completed' : 'Pending'}</p>
            <p><strong>Task completed for today:</strong> {task.completion ? 'Yes' : 'No'}</p>
            <div className="card actions">
                <button onClick={() => onDelete(task.id)}>Delete</button>
                <button onClick={() => onToggleStatus(task.id)}>Toggle Status</button>
                <button onClick={() => onEdit(task)}>Edit</button>
            


            </div>



        </div>

    );
}

export default TaskCard

 