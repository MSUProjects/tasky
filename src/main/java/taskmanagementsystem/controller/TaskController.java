package taskmanagementsystem.controller;


import jakarta.validation.Valid;
import taskmanagementsystem.dto.ApiResponse;
import taskmanagementsystem.model.Task;
import taskmanagementsystem.service.TaskService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import java.util.List;

@RestController
@RequestMapping("/api/v1/tasks")
public class TaskController {

    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    @PostMapping("/user/{id}")
    public ResponseEntity<ApiResponse> createTask(@Valid @RequestBody Task task, @PathVariable("id") Long userId, Authentication authentication) {
        return new ResponseEntity<>(service.createTask(task, userId, authentication.getName()), HttpStatus.CREATED);
    }

    @GetMapping("/{taskId}")
    public ResponseEntity<ApiResponse> getTaskById(@PathVariable Integer taskId, Authentication authentication) {
        return new ResponseEntity<>(service.getTaskById(taskId, authentication.getName()), HttpStatus.OK);
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<List<Task>> getAllTasks(@PathVariable("id") Long userId, Authentication authentication) {
        return new ResponseEntity<>(service.getAllTasks(userId, authentication.getName()), HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse> updateTask(@PathVariable Integer id, @Valid @RequestBody Task task, Authentication authentication) {
        return new ResponseEntity<>(service.updateTask(task, id, authentication.getName()), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTaskById(@PathVariable Integer id, Authentication authentication) {
        service.deleteTask(id, authentication.getName());
        return ResponseEntity.ok("Task deleted successfully");
    }

    @PatchMapping("/{id}/task-done")
    public ResponseEntity<ApiResponse> completedTodo(@PathVariable Integer id, Authentication authentication) {
        return  ResponseEntity.ok(service.doneTask(id, authentication.getName()));
    }

    @PatchMapping("/{id}/task-pending")
    public ResponseEntity<ApiResponse> inCompletedTodo(@PathVariable Integer id, Authentication authentication){
        return ResponseEntity.ok(service.pendingTask(id, authentication.getName()));
    }
}
