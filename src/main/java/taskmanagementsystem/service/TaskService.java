package taskmanagementsystem.service;

import taskmanagementsystem.dto.ApiResponse;
import taskmanagementsystem.model.Task;

import java.util.List;

public interface TaskService {
    ApiResponse createTask(Task task, Long userId, String usernameOrEmail);

    ApiResponse getTaskById(Integer taskId, String usernameOrEmail);

    List<Task> getAllTasks(Long userId, String usernameOrEmail);

    ApiResponse updateTask(Task task, Integer id, String usernameOrEmail);

    void deleteTask(Integer id, String usernameOrEmail);

    ApiResponse doneTask(Integer id, String usernameOrEmail);

    ApiResponse pendingTask(Integer id, String usernameOrEmail);
}
