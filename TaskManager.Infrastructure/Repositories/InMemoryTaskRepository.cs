using System.Collections.Concurrent;
using TaskManager.Domain.Entities;
using TaskManager.Domain.Interfaces;

namespace TaskManager.Infrastructure.Repositories;

public class InMemoryTaskRepository : ITaskRepository
{
    private readonly ConcurrentDictionary<Guid, TaskItem> _tasks = new();

    public Task<IEnumerable<TaskItem>> GetAllAsync()
    {
        var tasks = _tasks.Values.OrderByDescending(t => t.CreatedAt);
        return Task.FromResult<IEnumerable<TaskItem>>(tasks.ToList());
    }

    public Task<TaskItem?> GetByIdAsync(Guid id)
    {
        _tasks.TryGetValue(id, out var task);
        return Task.FromResult(task);
    }

    public Task<TaskItem> AddAsync(TaskItem task)
    {
        if (task == null)
            throw new ArgumentNullException(nameof(task));

        if (!_tasks.TryAdd(task.Id, task))
            throw new InvalidOperationException($"Task with ID {task.Id} already exists");

        return Task.FromResult(task);
    }

    public Task<TaskItem?> UpdateAsync(TaskItem task)
    {
        if (task == null)
            throw new ArgumentNullException(nameof(task));

        if (_tasks.TryGetValue(task.Id, out var existingTask))
        {
            _tasks[task.Id] = task;
            return Task.FromResult<TaskItem?>(task);
        }

        return Task.FromResult<TaskItem?>(null);
    }

    public Task<bool> DeleteAsync(Guid id)
    {
        var removed = _tasks.TryRemove(id, out _);
        return Task.FromResult(removed);
    }
}
