package taskmanagementsystem.service.impl;

import taskmanagementsystem.dto.ApiResponse;
import taskmanagementsystem.exception.ResourceNotFoundException;
import taskmanagementsystem.exception.ApiException;
import taskmanagementsystem.model.Task;
import taskmanagementsystem.model.User;
import taskmanagementsystem.repository.TaskRepository;
import taskmanagementsystem.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import taskmanagementsystem.service.TaskService;

import java.util.List;

@Service
public class TaskServiceImpl implements TaskService {
    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskServiceImpl(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    @Override
    public ApiResponse createTask(Task task, Long userId, String usernameOrEmail) {
        requireCurrentUser(userId, usernameOrEmail);
        User user = userRepository.findById(userId).orElseThrow(()->new ResourceNotFoundException("User not found, Id: " + userId));
        task.setUser(user);

        Task savedTask = taskRepository.save(task);
        return new ApiResponse("Task Saved", savedTask);
    }

    @Override
    public ApiResponse getTaskById(Integer taskId, String usernameOrEmail) {
        Task task = findOwnedTask(taskId, usernameOrEmail);
        return new ApiResponse("Found task", task);
    }

    @Override
    public List<Task> getAllTasks(Long userId, String usernameOrEmail) {
        requireCurrentUser(userId, usernameOrEmail);
        User user = userRepository.findById(userId).orElseThrow(()->new ResourceNotFoundException("User not found, Id" + userId));
        List<Task> taskList = taskRepository.findAllByUserId(user.getId());
        return taskList;
    }

    @Override
    public ApiResponse updateTask(Task task, Integer id, String usernameOrEmail) {
        Task foundTask = findOwnedTask(id, usernameOrEmail);
        foundTask.setTask(task.getTask());
        foundTask.setCompleted(task.getCompleted());
        foundTask.setDetails(task.getDetails()); // Set details
        Task updatedTask = taskRepository.save(foundTask);
        return new ApiResponse("Task updated!",updatedTask);
    }

    @Override
    public void deleteTask(Integer id, String usernameOrEmail) {
        Task task = findOwnedTask(id, usernameOrEmail);
        taskRepository.delete(task);
    }

    @Override
    public ApiResponse doneTask(Integer id, String usernameOrEmail) {
        Task task = findOwnedTask(id, usernameOrEmail);
        task.setCompleted(true);
        return new ApiResponse("Task done", taskRepository.save(task));
    }

    @Override
    public ApiResponse pendingTask(Integer id, String usernameOrEmail) {
        Task task = findOwnedTask(id, usernameOrEmail);
        task.setCompleted(false);
        return new ApiResponse("Task pending", taskRepository.save(task));
    }

    private User requireCurrentUser(Long userId, String usernameOrEmail) {
        User currentUser = userRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
        if (!currentUser.getId().equals(userId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only access your own tasks.");
        }
        return currentUser;
    }

    private Task findOwnedTask(Integer taskId, String usernameOrEmail) {
        User currentUser = userRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found, Id: " + taskId));
        if (!task.getUser().getId().equals(currentUser.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only access your own tasks.");
        }
        return task;
    }
}
